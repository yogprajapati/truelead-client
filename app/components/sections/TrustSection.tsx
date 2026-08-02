import { TRUST_CONTENT, TRUST_POINTS } from "@/app/constants/landing/trust";
import Container from "@/app/components/ui/Container";

export default function TrustSection() {
  return (
    <section id="why-us" aria-labelledby="trust-heading" className="bg-background">
      <Container className="py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {TRUST_CONTENT.eyebrow}
          </p>
          <h2
            id="trust-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            {TRUST_CONTENT.headline}
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {TRUST_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <article key={point.id} className="flex flex-col gap-4">
                <Icon className="h-8 w-8 text-primary" strokeWidth={1.75} />
                <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
                <p className="text-sm leading-6 text-foreground/70">{point.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
