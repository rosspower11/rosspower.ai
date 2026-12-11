"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight } from "@rosspower/ui/components/Icon";

/**
 * A row of cards that slides sideways: swipe or scroll it, or use the arrows. Cards snap into place.
 * Plain CSS scrolling, so every card is in the HTML and it works without JavaScript.
 */
export function Slider({
  label,
  hideLabel,
  children,
}: {
  label: string;
  hideLabel?: boolean;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const slide = (direction: 1 | -1) => {
    const el = track.current;
    if (el)
      el.scrollBy({
        left: direction * el.clientWidth * 0.85,
        behavior: "smooth",
      });
  };
  const button =
    "flex size-11 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-cream";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-end gap-4 border-b border-ink pb-3">
        <p className={hideLabel ? "sr-only" : "type-label mr-auto text-ink/70"}>
          {label}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Previous: ${label}`}
            onClick={() => slide(-1)}
            className={button}
          >
            <ArrowRight className="size-4 rotate-180" />
          </button>
          <button
            type="button"
            aria-label={`Next: ${label}`}
            onClick={() => slide(1)}
            className={button}
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="-mx-(--section-px) flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-(--section-px) px-(--section-px) pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
