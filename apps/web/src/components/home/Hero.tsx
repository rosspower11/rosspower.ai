import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@rosspower/ui/components/Icon";
import { about, hero, numbers } from "@/content/onepage";
import { DotPortrait } from "./DotPortrait";

/**
 * The hero, laid out as on aipowered.xyz: Ross's line large and light, one sentence on who he is and
 * two buttons, beside his portrait drawn in dots (their sphere's counterpart). Under it, a rule and his three numbers.
 * The portrait photo itself is in the About section. Earlier heroes are kept in HeroQuote.tsx and HeroSpotlight.tsx.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="w-full overflow-hidden">
      <div className="wrap grid items-end gap-x-10 laptop:min-h-[min(calc(100svh-var(--header-h)-150px),760px)] laptop:grid-cols-12">
        <div className="flex flex-col gap-7 self-center pt-[clamp(40px,9svh,104px)] pb-10 laptop:col-span-7 laptop:pb-[clamp(40px,9svh,104px)]">
          <h1 id="hero-title" aria-label={hero.quote}>
            {hero.quoteLines.map((line, i) => (
              <span key={line} aria-hidden className="hero-line">
                <span className="hero-line-inner" style={{ "--delay": `${250 + i * 140}ms` } as React.CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="lede max-w-[34em]" data-rise>
            {hero.body}
          </p>
          <div className="flex flex-wrap gap-3" data-rise style={{ "--i": 1 } as React.CSSProperties}>
            <Button href={hero.primary.href} variant="ink">
              {hero.primary.label}
              <ArrowRight />
            </Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
        <DotPortrait
          src={hero.portrait}
          alt={about.photo.alt}
          className="relative mx-auto aspect-[682/760] w-full max-w-[340px] tablet:max-w-[420px] laptop:col-span-5 laptop:mr-0 laptop:max-w-[500px]"
        />
      </div>

      <div className="wrap">
        <dl className="grid border-t border-line tablet:grid-cols-3">
          {numbers.map((n, i) => (
            <div
              key={n.value}
              data-rise
              style={{ "--i": i } as React.CSSProperties}
              className="flex flex-col gap-2 border-b border-soft py-6 tablet:border-b-0 tablet:py-8 tablet:pr-10"
            >
              <dt className="max-w-[30ch] text-[15px] leading-[1.4] text-mid">{n.label}</dt>
              <dd className="num order-first text-[clamp(1.75rem,3vw,2.5rem)] leading-none">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
