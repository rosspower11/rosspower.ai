import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { find } from "@/content/onepage";

/** "Find Ross Power": one ruled column per profile, with its follower count and handle. */
export function Find() {
  return (
    <section id="find" aria-labelledby="find-title" className="sec">
      <div className="wrap">
        <h2 id="find-title" className="tag">
          {find.label}
        </h2>
        <ul className="grid tablet:grid-cols-3 tablet:gap-x-8">
          {find.profiles.map((profile, i) => (
            <li key={profile.label} data-rise style={{ "--i": i } as React.CSSProperties}>
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-5 border-t border-soft py-6 transition-colors hover:border-ink"
              >
                <span className="type-label flex items-center justify-between text-mid transition-colors group-hover:text-ink">
                  {profile.label}
                  <ArrowUpRight className="size-3.5" />
                </span>
                <span className="num text-[clamp(2.25rem,4.4vw,3.75rem)] leading-none">{profile.followers}</span>
                <span className="type-label text-tone">followers · {profile.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
