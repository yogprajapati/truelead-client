import { HERO_CONTENT } from "@/app/constants/landing/hero";
import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

export default function FinalCta() {
  return (
    <section id="get-started" aria-labelledby="final-cta-heading" className="border-t border-border bg-foreground">
      <Container size="sm" className="py-24 text-center">
        <h2
          id="final-cta-heading"
          className="text-3xl font-bold tracking-tight text-background md:text-4xl"
        >
          Stop guessing. Start reaching out with confidence.
        </h2>
        <p className="mt-4 text-lg text-background/70">
          Be one of the first teams to try TrueLead.
        </p>
        <Button href={HERO_CONTENT.primaryCtaHref} size="lg" className="mt-10">
          {HERO_CONTENT.primaryCtaLabel}
        </Button>
      </Container>
    </section>
  );
}
