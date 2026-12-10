import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { about } from "@/content/onepage";
import { SectionHead } from "./SectionHead";

/** About: a short first-person bio beside Ross's black and white portrait. */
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
        <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden bg-wash laptop:col-span-5 laptop:justify-self-end">
          <Image
            src={about.photo.src}
            alt={about.photo.alt}
            fill
            sizes="(min-width: 1200px) 460px, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </Section>
  );
}
