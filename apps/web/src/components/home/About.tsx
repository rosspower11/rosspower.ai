import Image from "next/image";
import { about } from "@/content/onepage";

/** About: his first line as the statement, then the rest of the short bio beside his portrait. */
export function About() {
  const [first, ...rest] = about.body;
  return (
    <section id="about" aria-labelledby="about-title" className="sec">
      <div className="wrap">
        <h2 id="about-title" className="tag">
          {about.label}
        </h2>
        <p className="statement max-w-[19em]" data-rise>
          {first}
        </p>
        <div className="split mt-(--gap-block)">
          <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden bg-wash" data-rise>
            <Image src={about.photo.src} alt={about.photo.alt} fill sizes="280px" className="object-cover grayscale" />
          </div>
          <div className="flex max-w-[40em] flex-col gap-4 border-t border-soft pt-6" data-rise>
            {rest.map((p) => (
              <p key={p} className="lede text-ink">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
