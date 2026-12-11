import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { about } from "@/content/onepage";
import { SectionHead } from "./SectionHead";

/** About: a short first-person bio (his portrait is in the hero). */
export function About() {
  return (
    <Section id="about" aria-labelledby="about-title">
      <Container className="grid items-start gap-x-10 gap-y-10 laptop:grid-cols-12">
        <div className="flex flex-col gap-8 laptop:col-span-7">
          <SectionHead id="about-title" title={about.label} />
          <div className="flex max-w-[58ch] flex-col gap-4">
            {about.body.map((p, i) => (
              <p key={p} className={i === 0 ? "type-p-lg" : "text-ink/85"}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
