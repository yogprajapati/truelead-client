import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In or Create an Account | TrueLead",
  description: "Sign in or create a TrueLead account to start turning your leads into verified, ready to send outreach.",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
