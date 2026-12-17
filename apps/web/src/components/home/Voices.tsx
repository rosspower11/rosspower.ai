import Image from "next/image";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { voices } from "@/content/voices";
import { Slider } from "./Slider";

/**
 * "In their words": every recorded story in one sliding row, then every other quote in a second.
 * The videos load only when someone presses play.
 */
export function Voices() {
  return (
    <section id="voices" aria-labelledby="voices-title" className="sec overflow-hidden">
      <div className="wrap flex flex-col">
        <p className="tag">{voices.label}</p>
        <div className="mb-(--gap-block) flex flex-col gap-6 laptop:flex-row laptop:items-end laptop:justify-between">
          <h2 id="voices-title" className="statement max-w-[15em]" data-rise>
            {voices.body}
          </h2>
          <a href={voices.more.href} target="_blank" rel="noopener noreferrer" className="text-link self-start laptop:self-auto">
            {voices.more.label}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="flex flex-col gap-10 tablet:gap-14">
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
                className="aspect-video w-full border border-soft bg-wash object-cover"
              >
                <source src={film.video} type="video/mp4" />
              </video>
              <blockquote className="text-[19px] leading-[1.35] tracking-[-0.015em]">
                “{film.quote}”
              </blockquote>
              <p className="type-label text-mid">
                {film.name} · {film.role}
              </p>
            </li>
          ))}
        </Slider>

        <Slider label={`${voices.quotes.length} more things they said`}>
          {voices.quotes.map((q) => (
            <li
              key={q.quote}
              className="flex w-[84%] shrink-0 snap-start flex-col justify-between gap-8 border border-soft p-6 tablet:w-[46%] laptop:w-[31.5%] tablet:p-7"
            >
              <blockquote className="text-[17px] leading-[1.45]">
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
                <p className="type-label text-mid">
                  <span className="block text-ink">{q.name}</span>
                  {q.role}
                </p>
              </div>
            </li>
          ))}
        </Slider>
        </div>
      </div>
    </section>
  );
}
