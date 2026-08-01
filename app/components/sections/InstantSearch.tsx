import Link from "next/link";
import { Search, CheckCircle2 } from "lucide-react";
import {
  INSTANT_SEARCH_CONTENT,
  INSTANT_SEARCH_HIGHLIGHTS,
  INSTANT_SEARCH_MOCK,
} from "@/app/constants/landing/instant-search";

// Spotlights the B2B Search Module (see app/dashboard/search) as a second,
// faster path alongside the batch-upload flow the rest of the page walks
// through — for when you only need one answer, not a whole list. The
// mockup card on the right is illustrative only (see INSTANT_SEARCH_MOCK's
// doc comment); the real feature always renders live data.
export default function InstantSearch() {
  return (
    <section id="instant-search" aria-labelledby="instant-search-heading" className="border-t border-border bg-muted">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              {INSTANT_SEARCH_CONTENT.eyebrow}
            </p>
            <h2
              id="instant-search-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              {INSTANT_SEARCH_CONTENT.headline}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-foreground/70">
              {INSTANT_SEARCH_CONTENT.subheadline}
            </p>

            <ul className="mt-10 flex flex-col gap-6">
              {INSTANT_SEARCH_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id} className="flex gap-4">
                    <Icon className="h-6 w-6 flex-shrink-0 text-primary" strokeWidth={1.75} />
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm leading-6 text-foreground/70">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href={INSTANT_SEARCH_CONTENT.ctaHref}
              className="mt-10 inline-flex items-center justify-center rounded-DEFAULT bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {INSTANT_SEARCH_CONTENT.ctaLabel}
            </Link>
          </div>

          <div className="relative isolate">
            <div className="absolute inset-0 -z-10 rounded-DEFAULT bg-primary/5 blur-3xl" />
            <div className="relative rounded-DEFAULT border border-border bg-background p-6">
              <div className="flex items-center gap-2 rounded-DEFAULT border border-border bg-muted px-4 py-2.5">
                <Search className="h-4 w-4 flex-shrink-0 text-foreground/40" />
                <span className="text-sm text-foreground/70">{INSTANT_SEARCH_MOCK.companyName}</span>
              </div>

              <div className="mt-4 rounded-DEFAULT border border-border p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">{INSTANT_SEARCH_MOCK.companyName}</span>
                  <span className="inline-flex items-center gap-1 rounded-DEFAULT border border-success/30 bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {INSTANT_SEARCH_MOCK.products.map((product) => (
                    <div key={product.name} className="rounded-DEFAULT border border-border bg-muted p-3">
                      <p className="text-sm font-semibold text-foreground">{product.name}</p>
                      <p className="mt-1 text-xs leading-5 text-foreground/70">{product.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
