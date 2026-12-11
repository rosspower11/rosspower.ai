import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { voices } from "@/content/voices";
import { SectionHead } from "./SectionHead";
import { Slider } from "./Slider";

/**
 * "In their words": every recorded story in one sliding row, then every other quote in a second.
 * The videos load only when someone presses play.
 */
export function Voices() {
  return (
    <Section
      id="voices"
      tone="sand"
      aria-labelledby="voices-title"
      className="overflow-hidden"
    >
      <Container className="flex flex-col gap-10 tablet:gap-14">
        <div className="flex flex-col gap-6 laptop:flex-row laptop:items-end laptop:justify-between">
          <SectionHead
            id="voices-title"
            title={voices.label}
            body={voices.body}
          />
          <a
            href={voices.more.href}
            target="_blank"
            rel="noopener noreferrer"
            className="type-label inline-flex items-center gap-2 self-start underline-offset-4 hover:underline laptop:self-auto"
          >
            {voices.more.label}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <Slider label="Stories on video" hideLabel>
          {voices.films.map((film) => (
            <li
              key={film.name}
              className="flex w-[84%] shrink-0 snap-start flex-col gap-4 tablet:w-[46%] laptop:w-[31.5%]"
            >
              <video
                controls
                playsInline
                preload="none"
                poster={film.poster}
                aria-label={`${film.name} on working with Ross`}
                className="aspect-video w-full border border-ink bg-ink object-cover"
              >
                <source src={film.video} type="video/mp4" />
              </video>
              <blockquote className="font-display text-[18px] leading-[1.35] tracking-[-0.03em]">
                “{film.quote}”
              </blockquote>
              <p className="type-label text-ink/70">
                {film.name} · {film.role}
              </p>
            </li>
          ))}
        </Slider>

        <Slider label={`${voices.quotes.length} more things they said`}>
          {voices.quotes.map((q) => (
            <li
              key={q.quote}
              className="flex w-[84%] shrink-0 snap-start flex-col justify-between gap-8 border border-ink bg-cream p-6 tablet:w-[46%] laptop:w-[31.5%] tablet:p-7"
            >
              <blockquote className="font-display text-[16px] leading-[1.45] tracking-[-0.03em]">
                “{q.quote}”
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="relative size-14 shrink-0 overflow-hidden bg-wash">
                  <Image
                    src={q.photo}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover grayscale"
                  />
                </div>
                <p className="type-label text-ink/70">
                  <span className="block text-ink">{q.name}</span>
                  {q.role}
                </p>
              </div>
            </li>
          ))}
        </Slider>
      </Container>
    </Section>
  );
}
