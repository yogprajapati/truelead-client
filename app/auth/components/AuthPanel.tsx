"use client";

import { useState } from "react";
import Image from "next/image";
import SignInForm from "@/app/auth/components/SignInForm";
import SignUpForm from "@/app/auth/components/SignUpForm";
import Card from "@/app/components/ui/Card";
import { SITE_NAME } from "@/app/constants/landing/site";
import type { AuthSessionResponse } from "@/app/types/auth";

export type Mode = "signin" | "signup";

interface AuthPanelProps {
  initialMode?: Mode;
  onAuthenticated: (session: AuthSessionResponse) => void;
}

export default function AuthPanel({ initialMode = "signin", onAuthenticated }: AuthPanelProps) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const isSignIn = mode === "signin";

  return (
    <Card className="relative mx-auto w-full max-w-4xl overflow-hidden">
      {/* Mobile (<md): one full-width form at a time. The page itself
          scrolls (same strategy as the forgot/reset-password screens) —
          previously bounded to max-h-[80vh] with its own overflow-y-auto,
          which used a static vh unit (wrong on mobile browsers with a
          collapsing address bar) and hid the scrollbar with no other
          affordance, so a long SignUpForm could get silently clipped. */}
      <div className="md:hidden">
        {isSignIn ? (
          <SignInForm onSuccess={onAuthenticated} />
        ) : (
          <SignUpForm onSuccess={onAuthenticated} />
        )}
      </div>

      {/* Desktop (md+): both forms sit in fixed left/right halves at all
          times; only the colored overlay panel slides to cover whichever
          side is inactive. Each half scrolls independently so a tall
          sign-up form never grows the panel (or the page) taller. */}
      <div className="relative hidden md:block md:h-[min(640px,70vh)]">
        <div className="absolute inset-y-0 left-0 w-1/2 overflow-y-auto scrollbar-hide" inert={!isSignIn}>
          <div className="flex min-h-full items-start justify-center">
            <SignInForm onSuccess={onAuthenticated} />
          </div>
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2 overflow-y-auto scrollbar-hide" inert={isSignIn}>
          <div className="flex min-h-full items-start justify-center">
            <SignUpForm onSuccess={onAuthenticated} />
          </div>
        </div>

        <div
          className={`absolute inset-y-0 z-10 flex w-1/2 flex-col items-center justify-center gap-4 bg-primary p-10 text-center text-primary-foreground transition-transform duration-500 ease-in-out ${
            isSignIn ? "translate-x-full" : "translate-x-0"
          }`}
        >
          <div className="rounded-full bg-background p-2.5">
            <Image
              src="/android-chrome-512x512.png"
              alt={`${SITE_NAME} logo`}
              width={56}
              height={56}
              className="rounded-full"
            />
          </div>

          {isSignIn ? (
            <>
              <h3 className="text-xl font-bold">New here?</h3>
              <p className="text-sm text-primary-foreground/80">
                Create an account to start turning your leads into verified, ready to send outreach.
              </p>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="rounded-DEFAULT border border-primary-foreground/40 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold">Already have an account?</h3>
              <p className="text-sm text-primary-foreground/80">Sign in to pick up right where you left off.</p>
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="rounded-DEFAULT border border-primary-foreground/40 px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>

      <div className="border-t border-border bg-muted px-8 py-4 text-center text-sm md:hidden">
        {isSignIn ? (
          <button type="button" onClick={() => setMode("signup")} className="font-semibold text-primary">
            New here? Create an account
          </button>
        ) : (
          <button type="button" onClick={() => setMode("signin")} className="font-semibold text-primary">
            Already have an account? Sign in
          </button>
        )}
      </div>
    </Card>
  );
}
