import { ArrowRight, ArrowUpRight } from "@rosspower/ui/components/Icon";
import { Logo } from "@rosspower/ui/components/Logo";
import Image from "next/image";
import { hero, work, type WorkRow } from "@/content/onepage";

/** A row's brand logo: recoloured to the theme's ink from a mask, shown as it is, or the site's own Ross Power logo. */
function RowLogo({ logo }: { logo: NonNullable<WorkRow["logo"]> }) {
  if (logo.kind === "ross") return <Logo color="var(--color-ink)" className="h-[24px]" />;
  const size = { height: logo.height, width: logo.height * logo.ratio };
  if (logo.kind === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo.src} alt="" style={size} className="logo-img" />;
  }
  const mask = `url("${logo.src}") left center / contain no-repeat`;
  return <span aria-hidden className="block bg-ink" style={{ ...size, mask, WebkitMask: mask }} />;
}

/** A row is one link, unless it carries its own booking buttons. */
function RowShell({ row, children }: { row: WorkRow; children: React.ReactNode }) {
  const className = "group flex flex-col gap-7 py-7 tablet:py-9";
  if (row.options) return <div className={className}>{children}</div>;
  return (
    <a
      href={row.link.href}
      {...(row.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${className} transition-colors hover:bg-sand`}
    >
      {children}
    </a>
  );
}

const rows = work.flatMap((group) => group.rows.map((row) => ({ row, audience: group.audience })));

/**
 * "What I do" as a ledger, like the offers on aipowered.xyz: one numbered, ruled row per business,
 * its name on the left, who it is for and what it is in the middle, where it leads on the right.
 */
export function WhatIDo() {
  return (
    <section id="work" aria-labelledby="work-title" className="sec pt-[clamp(56px,8vw,112px)]">
      <div className="wrap">
        <p className="tag">What I do</p>
        <h2 id="work-title" className="statement max-w-[17em]" data-rise>
          {hero.headline}
        </h2>

        <ul className="mt-(--gap-block) border-t border-line">
          {rows.map(({ row, audience }, i) => (
            <li key={row.name + (row.sub ?? "")} className="border-b border-soft" data-rise>
              <RowShell row={row}>
                <div className="grid gap-x-8 gap-y-4 tablet:grid-cols-12">
                  <span className="type-label text-mid tabular-nums tablet:col-span-1 tablet:pt-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-3 tablet:col-span-3">
                    {row.logo ? (
                      <>
                        <span className="sr-only">{row.name}</span>
                        <RowLogo logo={row.logo} />
                      </>
                    ) : (
                      <p className="h2s">{row.name}</p>
                    )}
                    {row.sub ? <p className="text-[19px] leading-[1.15] tracking-[-0.015em] text-mid">{row.sub}</p> : null}
                  </div>
                  <div className="flex flex-col gap-3 tablet:col-span-5">
                    <p className="type-label text-mid">{audience}</p>
                    <p className="max-w-[54ch] text-[clamp(1.0625rem,1.3vw,1.1875rem)] leading-[1.45]">{row.body}</p>
                    <p className="type-label text-tone">{row.meta}</p>
                    {row.partners ? (
                      <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-3">
                        {row.partners.map((partner) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={partner.name}
                            src={partner.src}
                            alt={partner.name}
                            style={{ height: partner.height, width: partner.height * partner.ratio }}
                            className="logo-img opacity-70"
                          />
                        ))}
                      </div>
                    ) : null}
                  </div>
                  {row.options ? (
                    <div className="flex flex-col gap-2 tablet:col-span-3">
                      {row.options.map((option) => (
                        <a
                          key={option.href}
                          href={option.href}
                          {...(option.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="flex items-center justify-between gap-4 border border-soft px-4 py-3 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                        >
                          <span className="flex flex-col gap-1">
                            <span className="text-[15px] leading-tight">{option.label}</span>
                            <span className="type-label opacity-70">{option.detail}</span>
                          </span>
                          {option.href.startsWith("http") ? <ArrowUpRight className="size-3.5 shrink-0" /> : <ArrowRight className="size-3.5 shrink-0" />}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-link min-h-0 self-start whitespace-nowrap tablet:col-span-3 tablet:justify-self-end tablet:pt-1">
                      {row.link.label}
                      {row.link.external ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5" />}
                    </p>
                  )}
                </div>
                {row.photos ? (
                  <div className="grid gap-3 tablet:grid-cols-12 tablet:gap-x-8">
                    <div className="grid gap-3 tablet:col-span-11 tablet:col-start-2 tablet:grid-cols-2 tablet:gap-4">
                      {row.photos.map((photo) => (
                        <div key={photo.src} className="relative aspect-[16/9] overflow-hidden border border-soft bg-wash">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                            style={{ objectPosition: photo.position ?? "center" }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </RowShell>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
