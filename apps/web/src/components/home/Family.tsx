import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { family } from "@/content/family";

type Member = (typeof family.members)[number];

function Card({ member }: { member: Member }) {
  return (
    <>
      <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-wash">
        <Image
          src={member.photo}
          alt={`${member.name}, portrait`}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 38vw, 72vw"
          className="object-cover grayscale transition-[filter] duration-500 group-focus-within:grayscale-0 group-hover:grayscale-0"
          style={{ objectPosition: member.position }}
        />
      </div>
      <h3 className="font-display flex items-center justify-between gap-3 text-[20px] leading-[1.15] tracking-[-0.04em] underline-offset-4 group-hover:[a_&]:underline">
        {member.name}
        {member.href ? <ArrowUpRight className="size-3.5 shrink-0" /> : null}
      </h3>
      <p className="type-p-sm text-ink/80">{member.bio}</p>
    </>
  );
}

/**
 * "1/5 of the Power Family": five portraits side by side, each with a short bio and a link to that person's site.
 * A sideways-scrolling row on phones and tablets, five equal columns on a laptop.
 */
export function Family() {
  return (
    <Section
      id="family"
      aria-labelledby="family-title"
      className="overflow-hidden"
    >
      <Container className="flex flex-col gap-10">
        <h2 id="family-title">{family.label}</h2>
        <ul
          tabIndex={0}
          aria-label="The Power family"
          className="-mx-(--section-px) flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-(--section-px) px-(--section-px) pb-2 [scrollbar-width:none] laptop:mx-0 laptop:grid laptop:grid-cols-5 laptop:overflow-visible laptop:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {family.members.map((member) => (
            <li
              key={member.name}
              className="group w-[72%] shrink-0 snap-start tablet:w-[38%] laptop:w-auto"
            >
              {member.href ? (
                <a
                  href={member.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-4"
                >
                  <Card member={member} />
                </a>
              ) : (
                <div className="flex flex-col gap-4">
                  <Card member={member} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
