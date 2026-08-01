import Link from "next/link";
import { ShieldCheck, CheckCircle2, FileSearch } from "lucide-react";
import { HERO_CONTENT } from "@/app/constants/landing/hero";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {HERO_CONTENT.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
          >
            {HERO_CONTENT.headline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-foreground/70">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={HERO_CONTENT.primaryCtaHref}
              className="inline-flex items-center justify-center rounded-DEFAULT bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {HERO_CONTENT.primaryCtaLabel}
            </Link>
            <Link
              href={HERO_CONTENT.secondaryCtaHref}
              className="inline-flex items-center justify-center rounded-DEFAULT border border-border px-8 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-muted"
            >
              {HERO_CONTENT.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        <div className="relative isolate">
          <div className="absolute inset-0 -z-10 rounded-DEFAULT bg-primary/5 blur-3xl" />
          <div className="relative rounded-DEFAULT border border-border bg-muted p-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col items-center gap-3 rounded-DEFAULT border border-border bg-background p-6 text-center">
                <FileSearch className="h-8 w-8 text-primary" strokeWidth={1.75} />
                <p className="text-sm font-medium text-foreground">Company Snapshot</p>
              </div>
              <div className="mt-8 flex flex-col items-center gap-3 rounded-DEFAULT border border-border bg-background p-6 text-center">
                <ShieldCheck className="h-8 w-8 text-primary" strokeWidth={1.75} />
                <p className="text-sm font-medium text-foreground">Verified &amp; Legitimate</p>
              </div>
              <div className="col-span-2 flex items-center justify-center gap-3 rounded-DEFAULT border border-border bg-background p-6">
                <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={1.75} />
                <p className="text-sm font-medium text-foreground">Ready to Send — Awaiting Your Approval</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
