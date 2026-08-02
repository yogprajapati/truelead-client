import { HOW_IT_WORKS_CONTENT, HOW_IT_WORKS_STEPS } from "@/app/constants/landing/how-it-works";
import Container from "@/app/components/ui/Container";

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="bg-background">
      <Container className="py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {HOW_IT_WORKS_CONTENT.eyebrow}
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            {HOW_IT_WORKS_CONTENT.headline}
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li key={item.id} className="flex flex-col gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-DEFAULT bg-primary text-base font-bold text-primary-foreground">
                {item.step}
              </span>
              <p className="text-lg font-semibold text-foreground">{item.title}</p>
              <p className="text-sm leading-6 text-foreground/70">{item.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
