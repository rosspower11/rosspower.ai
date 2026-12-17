"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** A mono label resolves out of noise, left to right, in under a second. */
function scramble(el: HTMLElement) {
  const text = el.textContent ?? "";
  if (!text.trim() || el.children.length) return;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 900);
    const done = Math.floor(t * text.length);
    let out = text.slice(0, done);
    for (let i = done; i < text.length; i++) {
      const c = text[i];
      out += /[a-z]/i.test(c) ? LETTERS[Math.floor(Math.random() * 26)] : c;
    }
    el.textContent = t < 1 ? out : text;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * The page's motion, as on aipowered.xyz: things marked data-rise come up as they are reached,
 * section labels (.tag) resolve out of noise, and the rule under the header fills as the page is read.
 * Nothing moves for visitors who ask for reduced motion (html.anim is never set for them).
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __rpReady?: boolean }).__rpReady = true;
    const anim = root.classList.contains("anim");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-in");
          if (anim && el.classList.contains("tag")) scramble(el);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-rise], main .tag").forEach((el) => io.observe(el));

    let raf = 0;
    const progress = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--p", max > 0 ? String(Math.min(1, window.scrollY / max)) : "0");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(progress);
    };
    progress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
