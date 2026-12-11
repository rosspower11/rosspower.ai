import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { hero, keynotes, speaking } from "@/content/onepage";
import { HeroVideo } from "./HeroVideo";
import { SectionHead } from "./SectionHead";

/**
 * Speaking: the four keynotes as ruled rows that open in place (plain <details>, so all the text is in
 * the HTML for search and AI crawlers), then two recent stages.
 */
export function Speaking() {
  return (
    <Section id="speaking" tone="sand" aria-labelledby="speaking-title">
      <Container className="flex flex-col gap-12 tablet:gap-16">
        <div className="flex flex-col gap-8 laptop:flex-row laptop:items-end laptop:justify-between">
          <SectionHead id="speaking-title" title={speaking.label} body={speaking.body} />
          <Button href="/#contact" variant="ink" className="self-start laptop:self-auto">
            Book Ross to speak
          </Button>
        </div>

        {/* The event film that used to be the hero: muted, looping. */}
        <div className="relative aspect-video w-full overflow-hidden border border-ink bg-ink">
          <HeroVideo src={hero.video.src} poster={hero.video.poster} />
        </div>

        <div className="border-t border-ink">
          {keynotes.map((talk, i) => (
            <details key={talk.slug} id={`talk-${talk.slug}`} className="group border-b border-ink">
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-2 py-6 tablet:grid-cols-12 tablet:gap-x-10 tablet:py-8">
                <span className="type-label text-ink/60 tabular-nums tablet:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex flex-col gap-2 tablet:col-span-10 tablet:grid tablet:grid-cols-10 tablet:gap-x-10">
                  <span className="font-display text-[21px] leading-[1.15] tracking-[-0.04em] tablet:col-span-6 laptop:text-[26px]">
                    {talk.title}
                  </span>
                  <span className="type-label text-ink/70 tablet:col-span-4 tablet:pt-2">For: {talk.audience}</span>
                </span>
                <span aria-hidden className="talk-mark justify-self-end font-display text-[26px] leading-none transition-transform tablet:col-span-1">
                  +
                </span>
              </summary>

              <div className="grid gap-x-10 gap-y-8 pb-10 tablet:grid-cols-12">
                <div className="flex flex-col gap-5 tablet:col-span-6 tablet:col-start-2">
                  <p className="font-display text-[17px] leading-[1.4] tracking-[-0.03em]">{talk.promise}</p>
                  <p className="text-ink/85">{talk.description}</p>
                  <p className="type-p-sm text-ink/75">
                    <span className="font-bold">Formats:</span> {talk.formats}
                  </p>
                  <Button href={`/contact?talk=${talk.slug}`} variant="outline" size="sm" className="self-start">
                    Enquire about this talk
                  </Button>
                </div>
                <div className="tablet:col-span-4">
                  <p className="type-label mb-3 text-ink/70">The audience leaves with</p>
                  <ul className="border-t border-ink/25">
                    {talk.leaveWith.map((item) => (
                      <li key={item} className="type-p-sm border-b border-ink/25 py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>

        <div>
            <p className="type-label mb-3 text-ink/70">{speaking.stagesLabel}</p>
            <ul className="grid gap-6 border-t border-ink pt-6 tablet:grid-cols-2">
              {speaking.stages.map((stage) => (
                <li key={stage.title} className="flex flex-col gap-1.5">
                  <div className="relative mb-2 aspect-[16/10] overflow-hidden bg-wash">
                    <Image
                      src={stage.src}
                      alt={stage.alt}
                      fill
                      sizes="(min-width: 810px) 50vw, 100vw"
                      className="object-cover object-[50%_30%]"
                    />
                  </div>
                  <h3 className="font-display text-[19px] leading-[1.15] font-normal tracking-[-0.04em]">{stage.title}</h3>
                  <p className="type-label text-ink/70">{stage.meta}</p>
                </li>
              ))}
            </ul>
        </div>
      </Container>
    </Section>
  );
}
