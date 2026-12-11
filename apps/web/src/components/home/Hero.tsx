import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { about, hero } from "@/content/onepage";

/**
 * The hero: Ross's line and one sentence on who he is, beside his black and white portrait.
 * The event video sits in the Speaking section. Earlier heroes are kept in HeroQuote.tsx and HeroSpotlight.tsx.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="w-full border-b border-ink bg-cream text-ink">
      <div className="mx-auto grid w-full max-w-site items-center gap-10 px-(--section-px) py-12 tablet:grid-cols-12 tablet:gap-12 tablet:py-16">
        <div className="flex flex-col gap-8 tablet:col-span-7">
          <h1 id="hero-title" className="text-balance">
            {hero.quote}
          </h1>
          <p className="type-p-lg max-w-[46ch] text-ink/80">{hero.body}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={hero.primary.href} variant="ink">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="outline">
              {hero.secondary.label}
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[18px] bg-wash tablet:col-span-5 tablet:justify-self-end">
          <Image src={about.photo.src} alt={about.photo.alt} fill priority sizes="(min-width: 768px) 440px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
