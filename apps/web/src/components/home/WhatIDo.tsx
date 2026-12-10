import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowRight, ArrowUpRight } from "@rosspower/ui/components/Icon";
import { Logo } from "@rosspower/ui/components/Logo";
import Image from "next/image";
import { numbers, work, type WorkRow } from "@/content/onepage";

/** A row's brand logo: recoloured black from a mask, shown as it is, or the site's own Ross Power logo. */
function RowLogo({ logo }: { logo: NonNullable<WorkRow["logo"]> }) {
  if (logo.kind === "ross") return <Logo color="#111111" className="h-[26px]" />;
  const size = { height: logo.height, width: logo.height * logo.ratio };
  if (logo.kind === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo.src} alt="" style={size} />;
  }
  const mask = `url("${logo.src}") left center / contain no-repeat`;
  return <span aria-hidden className="block bg-ink" style={{ ...size, mask, WebkitMask: mask }} />;
}

/** A row is one link, unless it carries its own booking buttons. */
function RowShell({ row, children }: { row: WorkRow; children: React.ReactNode }) {
  const className = "group flex flex-col gap-6 py-6 tablet:px-4 tablet:py-7";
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

/**
 * "What I do", laid out as on Ross's one-pager: grouped by who each thing is for, one ruled row per
 * business, name on the left and what it is on the right. Each row is one link.
 */
export function WhatIDo() {
  return (
    <Section id="work" aria-labelledby="work-title">
      <Container className="flex flex-col gap-12 tablet:gap-16">
        <h2 id="work-title">What I do</h2>

        <div className="flex flex-col gap-10">
          {work.map((group) => (
            <div key={group.audience}>
              <h3 className="type-label border-b border-ink pb-3 font-mono font-normal tracking-normal text-ink/70">
                {group.audience}
              </h3>
              <ul>
                {group.rows.map((row) => (
                  <li key={row.name + (row.sub ?? "")} className="border-b border-ink/20 last:border-ink">
                    <RowShell row={row}>
                      <div className="grid gap-x-10 gap-y-3 tablet:grid-cols-12">
                        <div className="flex flex-col gap-2.5 tablet:col-span-4">
                          {row.logo ? (
                            <>
                              <span className="sr-only">{row.name}</span>
                              <RowLogo logo={row.logo} />
                            </>
                          ) : (
                            <p className="font-serif text-[30px] leading-[1.05] tracking-[-0.01em] laptop:text-[34px]">{row.name}</p>
                          )}
                          {row.sub ? (
                            <p className="font-serif text-[26px] leading-[1.05] tracking-[-0.01em] text-mid italic laptop:text-[30px]">
                              {row.sub}
                            </p>
                          ) : null}
                        </div>
                        <div className="flex flex-col gap-2 tablet:col-span-5">
                          <p className="max-w-[56ch]">{row.body}</p>
                          <p className="type-label text-ink/60">{row.meta}</p>
                        </div>
                        {row.options ? (
                          <div className="flex flex-col gap-2 tablet:col-span-3">
                            {row.options.map((option) => (
                              <a
                                key={option.href}
                                href={option.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/option flex items-center justify-between gap-4 border border-ink px-4 py-3 transition-colors hover:bg-ink hover:text-cream"
                              >
                                <span className="flex flex-col gap-0.5">
                                  <span className="text-[15px] leading-tight font-semibold">{option.label}</span>
                                  <span className="type-label opacity-70">{option.detail}</span>
                                </span>
                                <ArrowUpRight className="size-3.5 shrink-0" />
                              </a>
                            ))}
                          </div>
                        ) : (
                          <p className="type-label flex items-center gap-2 self-start font-semibold whitespace-nowrap tablet:col-span-3 tablet:justify-end tablet:pt-1">
                            <span className="underline-offset-4 group-hover:underline">{row.link.label}</span>
                            {row.link.external ? <ArrowUpRight className="size-3.5" /> : <ArrowRight className="size-3.5" />}
                          </p>
                        )}
                      </div>
                      {row.photos ? (
                        <div className="grid gap-3 tablet:grid-cols-2 tablet:gap-4">
                          {row.photos.map((photo) => (
                            <div key={photo.src} className="relative aspect-[16/9] overflow-hidden border border-ink/20 bg-wash">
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
                      ) : null}
                    </RowShell>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <dl className="grid border border-ink tablet:grid-cols-3">
          {numbers.map((n) => (
            <div
              key={n.value}
              className="flex flex-col gap-2 border-b border-ink p-6 last:border-b-0 tablet:border-r tablet:border-b-0 tablet:p-8 tablet:last:border-r-0"
            >
              <dt className="max-w-[34ch] text-ink/75">{n.label}</dt>
              <dd className="order-first font-serif text-[52px] leading-none tracking-[-0.01em] laptop:text-[64px]">{n.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
