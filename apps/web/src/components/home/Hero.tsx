import { Button } from "@/components/ui/Button";
import { hero } from "@/content/onepage";
import { HeroVideo } from "./HeroVideo";

/**
 * The hero: the event video edge to edge under a dark wash, with the one-pager's headline set over it,
 * bottom left. The earlier heroes are kept in HeroQuote.tsx and HeroSpotlight.tsx.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative w-full overflow-hidden bg-ink text-cream">
      <div aria-hidden className="absolute inset-0">
        <HeroVideo src={hero.video.src} poster={hero.video.poster} />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.55)]" />
      </div>
      <div className="relative mx-auto flex min-h-[560px] w-full max-w-site flex-col justify-end gap-6 px-(--section-px) pt-24 pb-10 tablet:min-h-[min(84vh,820px)] tablet:gap-8 tablet:pb-14">
        <p className="type-label text-cream/85">{hero.label}</p>
        <h1 id="hero-title" className="max-w-[15ch]">
          {hero.headline}
        </h1>
        <p className="type-p-lg max-w-[56ch] text-cream/90">{hero.body}</p>
        <div className="flex flex-wrap gap-3">
          <Button href={hero.primary.href} variant="cream">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="outline-light">
            {hero.secondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
