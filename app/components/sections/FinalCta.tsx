import Link from "next/link";
import { HERO_CONTENT } from "@/app/constants/landing/hero";

export default function FinalCta() {
  return (
    <section id="get-started" aria-labelledby="final-cta-heading" className="border-t border-border bg-foreground">
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2
          id="final-cta-heading"
          className="text-3xl font-bold tracking-tight text-background md:text-4xl"
        >
          Stop guessing. Start reaching out with confidence.
        </h2>
        <p className="mt-4 text-lg text-background/70">
          Be one of the first teams to try TrueLead.
        </p>
        <Link
          href={HERO_CONTENT.primaryCtaHref}
          className="mt-10 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {HERO_CONTENT.primaryCtaLabel}
        </Link>
      </div>
    </section>
  );
}
