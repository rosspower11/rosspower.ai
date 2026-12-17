"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/** Switches between the charcoal and paper palettes, and remembers the choice. The label names the one you'd switch to. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    // The saved theme is applied before paint by the script in the layout; read it back here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";
  const toggle = () => {
    const root = document.documentElement;
    const commit = () => {
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#1a1a1a" : "#f5f3ee");
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    if (root.classList.contains("anim") && doc.startViewTransition) {
      root.classList.add("theme-switch");
      doc.startViewTransition(commit).finished.finally(() => root.classList.remove("theme-switch"));
    } else commit();
    try {
      localStorage.setItem("rp-theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to the ${next} theme`}
      className={`theme-btn type-label inline-flex min-h-11 items-center gap-2 text-mid transition-colors hover:text-ink ${className ?? ""}`}
    >
      <i aria-hidden className="block" />
      <span suppressHydrationWarning>{next}</span>
    </button>
  );
}
