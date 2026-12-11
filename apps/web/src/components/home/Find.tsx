import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { find } from "@/content/onepage";

/** "Find Ross Power": one bordered tile per profile, with its handle and follower count. */
export function Find() {
  return (
    <Section id="find" aria-labelledby="find-title">
      <Container className="flex flex-col gap-10">
        <h2 id="find-title">{find.label}</h2>
        <ul className="grid border border-ink tablet:grid-cols-3">
          {find.profiles.map((profile) => (
            <li key={profile.label} className="border-b border-ink last:border-b-0 tablet:border-r tablet:border-b-0 tablet:last:border-r-0">
              <a
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-6 p-6 transition-colors hover:bg-ink hover:text-cream tablet:p-8"
              >
                <span className="type-label flex items-center justify-between">
                  {profile.label}
                  <ArrowUpRight className="size-3.5" />
                </span>
                <span className="font-display text-[40px] leading-none tracking-[-0.04em] laptop:text-[48px]">{profile.followers}</span>
                <span className="type-label opacity-70">followers · {profile.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
