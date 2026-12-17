"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@rosspower/ui/components/Icon";
import { Logo } from "@rosspower/ui/components/Logo";
import { bookLink, mainNav, menuNav } from "@/content/nav";
import { ThemeToggle } from "./ThemeToggle";

/** Ross Power wordmark, in the theme's ink. */
function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Ross Power, home" className="flex min-h-11 items-center">
      <Logo className="w-[132px] tablet:w-[148px]" color="var(--color-ink)" />
    </Link>
  );
}

export function SiteHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    // Stays at the top, as on aipowered.xyz: wordmark left; sections, the theme switch and Book Ross right.
    // The rule under it fills as the page is read. Phones: wordmark left, "Menu" right.
    <header className="sticky top-0 z-40 w-full bg-cream text-ink">
      <div className="wrap flex h-(--header-h) items-center justify-between gap-6">
        <Brand />
        <div className="flex items-center gap-[clamp(14px,2.2vw,30px)]">
          <nav aria-label="Main" className="hidden laptop:block">
            <ul className="flex flex-row items-center gap-[clamp(14px,2.2vw,30px)]">
              {mainNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle className="max-tablet:[&_span]:hidden" />
          <Button href={bookLink.href} variant="ink" size="sm" className="max-tablet:hidden">
            {bookLink.label}
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="type-label flex min-h-11 items-center text-ink laptop:hidden"
          >
            Menu
          </button>
        </div>
      </div>
      <div className="wrap">
        <div className="header-rule">
          <div className="scroll-progress" />
          <div className="scroll-tip" />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-cream p-0 text-ink backdrop:bg-cream"
      >
        <div className="wrap flex h-full flex-col">
          {/* The same row as the header, so "Close" sits where "Menu" was. */}
          <div className="flex h-(--header-h) shrink-0 items-center justify-between">
            <Brand onClick={close} />
            <button type="button" onClick={close} autoFocus className="type-label flex min-h-11 items-center">
              Close
            </button>
          </div>
          <div className="h-px shrink-0 bg-soft" />

          <nav aria-label="Menu" className="my-auto flex flex-col py-8">
            {menuNav.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex items-baseline gap-5 border-b border-soft py-5 text-[34px] leading-none font-light tracking-[-0.035em] transition-colors hover:text-mid tablet:text-[52px]"
              >
                <span className="type-label w-6 text-mid tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col pb-[max(20px,env(safe-area-inset-bottom))] tablet:flex-row tablet:justify-end tablet:pb-8">
            <Button href={bookLink.href} onClick={close} variant="ink" className="w-full tablet:w-auto">
              {bookLink.label}
              <ArrowRight />
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
