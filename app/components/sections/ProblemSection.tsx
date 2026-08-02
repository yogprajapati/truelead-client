import { PROBLEM_CONTENT } from "@/app/constants/landing/problem";
import Container from "@/app/components/ui/Container";

export default function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="border-t border-border bg-muted"
    >
      <Container className="py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {PROBLEM_CONTENT.eyebrow}
          </p>
          <h2
            id="problem-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            {PROBLEM_CONTENT.headline}
          </h2>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {PROBLEM_CONTENT.bullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-DEFAULT border border-border bg-background p-6 text-base leading-7 text-foreground/70"
            >
              {bullet}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
