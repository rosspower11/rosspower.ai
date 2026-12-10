import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { quotes } from "@/content/home";
import { voices } from "@/content/onepage";
import { SectionHead } from "./SectionHead";

/** Six short quotes from people Ross has trained, in a ruled grid. */
export function Voices() {
  return (
    <Section id="voices" tone="sand" aria-labelledby="voices-title">
      <Container className="flex flex-col gap-10 tablet:gap-14">
        <SectionHead id="voices-title" title={voices.label} />
        <ul className="grid border-t border-l border-ink tablet:grid-cols-2 laptop:grid-cols-3">
          {quotes.items.slice(0, 6).map((q) => (
            <li key={q.name} className="flex flex-col justify-between gap-8 border-r border-b border-ink p-6 tablet:p-8">
              <blockquote className="font-serif text-[24px] leading-[1.25] tracking-[-0.005em]">“{q.quote}”</blockquote>
              <p className="type-label text-ink/70">
                {q.name} · {q.role}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
