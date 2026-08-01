import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/app/store/authStore";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api/v1";

interface ErrorEnvelope {
  status: "error";
  code: number;
  msg: string;
}

// The shared axios instance for every authenticated/API call in the app.
// withCredentials is required so the HttpOnly refresh cookie is attached
// on the one path it's actually scoped to (Path=/api/v1/auth/refresh on
// the backend) — harmless to set globally since the browser only sends it
// to that exact path regardless of this flag on other requests.
export const api = axios.create({ baseURL: API_BASE_URL, withCredentials: true });

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
type QueueItem = { resolve: (token: string) => void; reject: (err: unknown) => void };
let pendingQueue: QueueItem[] = [];

function flushQueue(error: unknown, token: string | null) {
  for (const { resolve, reject } of pendingQueue) {
    if (error || !token) {
      reject(error);
    } else {
      resolve(token);
    }
  }
  pendingQueue = [];
}

function shapeError(error: AxiosError): Error {
  const data = error.response?.data as Partial<ErrorEnvelope> | undefined;
  return new Error(data?.msg ?? "Something went wrong. Please try again.");
}

// Public auth endpoints whose own 401s are a normal, expected outcome
// (wrong credentials, no session to refresh yet) — never grounds for the
// silent-refresh cascade below. Without this, a wrong password on login
// would trigger a doomed refresh attempt (no session exists yet), and
// that refresh call's own failure message ("invalid refresh token") would
// overwrite the real "invalid email or password" error shown to the user.
const PUBLIC_AUTH_PATHS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/forgot-password",
  "/auth/reset-password",
];

api.interceptors.response.use(
  (response) => response.data.data,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    const status = error.response?.status;
    const isPublicAuthCall = PUBLIC_AUTH_PATHS.some((path) => original?.url?.includes(path));

    if (status !== 401 || !original || original._retry || isPublicAuthCall) {
      return Promise.reject(shapeError(error));
    }

    if (isRefreshing) {
      return new Promise<string>((resolve, reject) => pendingQueue.push({ resolve, reject })).then(
        (newToken) => {
          original._retry = true;
          original.headers.Authorization = `Bearer ${newToken}`;
          return api(original);
        },
      );
    }

    original._retry = true;
    isRefreshing = true;
    try {
      // Plain axios.post (not the `api` instance) to avoid re-entering this
      // same response interceptor and recursing on a failed refresh.
      const { accessToken } = await axios
        .post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true })
        .then((r) => r.data.data);

      useAuthStore.getState().setAccessToken(accessToken);
      flushQueue(null, accessToken);

      original.headers.Authorization = `Bearer ${accessToken}`;
      return api(original);
    } catch (refreshError) {
      flushQueue(refreshError, null);
      useAuthStore.getState().clearSession();
      if (typeof window !== "undefined") {
        window.location.href = "/auth";
      }
      return Promise.reject(shapeError(refreshError as AxiosError));
    } finally {
      isRefreshing = false;
    }
  },
);

export { API_BASE_URL };
