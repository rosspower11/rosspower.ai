import type { ComponentType } from "react";
import {
  Instagram,
  LinkedIn,
  XLogo,
  YouTube,
} from "@rosspower/ui/components/Icon";
import { Logo } from "@rosspower/ui/components/Logo";
import { socials, type SocialLabel } from "@/content/nav";
import { footer } from "@/content/onepage";

const socialIcons: Record<
  SocialLabel,
  ComponentType<{ className?: string }>
> = {
  Instagram,
  LinkedIn,
  X: XLogo,
  YouTube,
};

/** The foot of the page: wordmark and socials over a rule, his four sites, the company line, then the wordmark again, very large and faint. */
export function SiteFooter() {
  return (
    <footer className="w-full overflow-hidden bg-cream text-ink">
      <div className="wrap flex flex-col gap-10 pt-14 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-6 ">
          <Logo className="w-[148px]" color="var(--color-ink)" />
          <ul className="flex gap-2" aria-label="Ross on social media">
            {socials.map(({ label, href }) => {
              const Icon = socialIcons[label];
              return (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center border border-soft text-mid transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                  >
                    <Icon className="size-[16px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-1 border-t border-soft pt-4 laptop:grid-cols-4">
          {footer.sites.map((site) => (
            <li key={site.label}>
              <a href={site.href} className="nav-link">
                {site.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-3 text-mid tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-8">
          <p className="type-label max-w-[60ch]">{footer.company}</p>
          <p className="type-label shrink-0">© {new Date().getFullYear()} Ross Power</p>
        </div>
      </div>
      {/* The wordmark again, very large and faint, running off the bottom edge. */}
      <div className="wrap overflow-hidden">
        <Logo className="-mb-[2.5%] w-full opacity-[0.09]" color="var(--color-ink)" />
      </div>
    </footer>
  );
}
