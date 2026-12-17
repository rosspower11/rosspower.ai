import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@rosspower/ui/components/Icon";
import { hero, keynotes, speaking } from "@/content/onepage";
import { HeroVideo } from "./HeroVideo";

/**
 * Speaking: the event film, then the four keynotes as numbered rows that open in place (plain <details>,
 * so all the text is in the HTML for search and AI crawlers), then two recent stages.
 */
export function Speaking() {
  return (
    <section id="speaking" aria-labelledby="speaking-title" className="sec">
      <div className="wrap">
        <p className="tag">{speaking.label}</p>
        <div className="flex flex-col gap-8 laptop:flex-row laptop:items-end laptop:justify-between">
          <div className="flex flex-col gap-5">
            <h2 id="speaking-title" className="statement max-w-[15em]" data-rise>
              {speaking.title}
            </h2>
            <p className="lede" data-rise>
              {speaking.lede}
            </p>
          </div>
          <Button href="/#contact" variant="ink" className="self-start laptop:self-auto">
            Book Ross to speak
            <ArrowRight />
          </Button>
        </div>

        {/* The event film that used to be the hero: muted, looping. */}
        <div className="relative mt-(--gap-block) aspect-video w-full overflow-hidden border border-soft bg-wash" data-rise>
          <HeroVideo src={hero.video.src} poster={hero.video.poster} />
        </div>

        <div className="mt-(--gap-block) border-t border-line">
          {keynotes.map((talk, i) => (
            <details key={talk.slug} id={`talk-${talk.slug}`} className="group border-b border-soft">
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-2 py-6 transition-colors hover:bg-sand tablet:grid-cols-12 tablet:gap-x-8 tablet:py-7">
                <span className="type-label text-mid tabular-nums tablet:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex flex-col gap-2 tablet:col-span-10 tablet:grid tablet:grid-cols-10 tablet:gap-x-8">
                  <span className="h2s tablet:col-span-6">{talk.title}</span>
                  <span className="type-label text-mid tablet:col-span-4 tablet:pt-2.5">For: {talk.audience}</span>
                </span>
                <span aria-hidden className="talk-mark justify-self-end text-[26px] leading-none font-light transition-transform tablet:col-span-1">
                  +
                </span>
              </summary>

              <div className="grid gap-x-8 gap-y-8 pt-2 pb-10 tablet:grid-cols-12">
                <div className="flex flex-col gap-5 tablet:col-span-6 tablet:col-start-2">
                  <p className="text-[clamp(1.125rem,1.45vw,1.3125rem)] leading-[1.4]">{talk.promise}</p>
                  <p className="text-mid">{talk.description}</p>
                  <p className="type-p-sm text-mid">
                    <span className="text-ink">Formats:</span> {talk.formats}
                  </p>
                  <Button href={`/contact?talk=${talk.slug}`} variant="outline" size="sm" className="self-start">
                    Enquire about this talk
                  </Button>
                </div>
                <div className="tablet:col-span-4">
                  <p className="type-label mb-3 text-mid">The audience leaves with</p>
                  <ul className="border-t border-soft">
                    {talk.leaveWith.map((item) => (
                      <li key={item} className="type-p-sm border-b border-soft py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className="split mt-(--gap-block)">
          <p className="type-label text-mid">{speaking.stagesLabel}</p>
          <ul className="grid gap-6 tablet:grid-cols-2">
            {speaking.stages.map((stage, i) => (
              <li key={stage.title} className="flex flex-col gap-1.5" data-rise style={{ "--i": i } as React.CSSProperties}>
                <div className="relative mb-2 aspect-[16/10] overflow-hidden bg-wash">
                  <Image
                    src={stage.src}
                    alt={stage.alt}
                    fill
                    sizes="(min-width: 810px) 40vw, 100vw"
                    className="object-cover object-[50%_30%] grayscale"
                  />
                </div>
                <h3>{stage.title}</h3>
                <p className="type-label text-mid">{stage.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
