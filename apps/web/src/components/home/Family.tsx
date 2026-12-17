import Image from "next/image";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { family } from "@/content/family";

type Member = (typeof family.members)[number];

function Card({ member }: { member: Member }) {
  return (
    <>
      <div className="relative aspect-[4/5] overflow-hidden bg-wash">
        <Image
          src={member.photo}
          alt={`${member.name}, portrait`}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 38vw, 72vw"
          className="object-cover grayscale transition-[filter] duration-500 group-focus-within:grayscale-0 group-hover:grayscale-0"
          style={{ objectPosition: member.position }}
        />
      </div>
      <h3 className="flex items-center justify-between gap-3 border-b border-soft pb-3 transition-colors group-hover:[a_&]:border-ink">
        {member.name}
        {member.href ? <ArrowUpRight className="size-3.5 shrink-0" /> : null}
      </h3>
      <p className="type-p-sm text-mid">{member.bio}</p>
    </>
  );
}

/**
 * "1/5 of the Power Family": five portraits side by side, each with a short bio and a link to that person's site.
 * A sideways-scrolling row on phones and tablets, five equal columns on a laptop.
 */
export function Family() {
  return (
    <section id="family" aria-labelledby="family-title" className="sec overflow-hidden">
      <div className="wrap">
        <p className="tag">Family</p>
        <h2 id="family-title" className="statement" data-rise>
          {family.label}
        </h2>
        <ul
          tabIndex={0}
          aria-label="The Power family"
          className="-mx-(--m) mt-(--gap-block) flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-(--m) px-(--m) pb-2 [scrollbar-width:none] laptop:mx-0 laptop:grid laptop:grid-cols-5 laptop:overflow-visible laptop:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {family.members.map((member, i) => (
            <li
              key={member.name}
              data-rise
              style={{ "--i": i } as React.CSSProperties}
              className="group w-[72%] shrink-0 snap-start tablet:w-[38%] laptop:w-auto"
            >
              {member.href ? (
                <a href={member.href} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4">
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
      </div>
    </section>
  );
}
