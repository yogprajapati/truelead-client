import { VALUE_PROPS_CONTENT, VALUE_PROPS } from "@/app/constants/landing/value-props";
import Container from "@/app/components/ui/Container";

export default function ValueProps() {
  return (
    <section aria-labelledby="value-props-heading" className="border-t border-border bg-muted">
      <Container className="py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {VALUE_PROPS_CONTENT.eyebrow}
          </p>
          <h2
            id="value-props-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            {VALUE_PROPS_CONTENT.headline}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {VALUE_PROPS.map((prop) => {
            const Icon = prop.icon;
            return (
              <article
                key={prop.id}
                className="rounded-DEFAULT border border-border bg-background p-8"
              >
                <Icon className="h-8 w-8 text-primary" strokeWidth={1.75} />
                <h3 className="mt-4 text-lg font-semibold text-foreground">{prop.title}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground/70">{prop.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
