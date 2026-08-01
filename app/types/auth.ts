export interface AuthUser {
  id: string;
  name: string;
  email: string;
  sector: string;
  sub_sector: string;
  company_overview: string;
  website: string;
}

export type AuthStatus = "idle" | "authenticating" | "authenticated" | "unauthenticated";

// Shape of the `data` field of the success envelope for auth endpoints that
// return a session (register/login). The axios response interceptor in
// app/lib/api.ts unwraps `{status, code, data}` down to just `data`, so a
// call site sees this shape directly, not an AxiosResponse wrapper.
export interface AuthSessionResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RefreshResponse {
  accessToken: string;
}

// Uniform body shape both /auth/forgot-password and /auth/reset-password
// return on success.
export interface MessageResponse {
  message: string;
}
