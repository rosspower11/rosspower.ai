import type { ComponentType } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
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

/** The black band from Ross's one-pager: his four sites in a row, then the company line. */
export function SiteFooter() {
  return (
    <Section as="footer" tone="ink" className="!pb-0">
      <Container className="flex flex-col gap-10 py-12 tablet:py-14">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Logo className="w-[168px]" color="#ffffff" />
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
                    className="flex size-11 items-center justify-center border border-cream/30 transition-colors hover:border-cream hover:bg-cream hover:text-ink"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-cream/25 pt-6 laptop:grid-cols-4">
          {footer.sites.map((site) => (
            <li key={site.label}>
              <a
                href={site.href}
                className="type-label font-semibold transition-colors hover:text-wash"
              >
                {site.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 text-cream/70 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-8">
          <p className="type-p-sm max-w-[640px]">{footer.company}</p>
          <p className="type-p-sm shrink-0">
            © {new Date().getFullYear()} Ross Power
          </p>
        </div>
      </Container>
      {/* The wordmark again, very large and faint, running off the bottom edge. */}
      <div className="overflow-hidden px-(--section-px)">
        <Logo className="-mb-[2.5%] w-full opacity-[0.09]" color="#ffffff" />
      </div>
    </Section>
  );
}
