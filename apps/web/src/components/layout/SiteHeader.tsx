"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@rosspower/ui/components/Icon";
import { Logo } from "@rosspower/ui/components/Logo";
import { bookLink, mainNav, menuNav } from "@/content/nav";

/** Ross Power wordmark: black on the white bar, white inside the dark menu. */
function Brand({ onClick, light = true }: { onClick?: () => void; light?: boolean }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Ross Power, home" className="flex items-center py-2">
      <Logo className="w-[148px] tablet:w-[176px]" color={light ? "#ffffff" : "#2b2b2d"} />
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
    // Full width, flat on the page, not fixed (scrolls away with it): wordmark left, sections and Book Ross right.
    // Phones: wordmark left, menu button right (the sections are in the menu).
    <header className="w-full border-b border-ink bg-cream text-ink">
      <div className="mx-auto flex w-full max-w-site items-center justify-between gap-6 px-(--section-px) py-3 tablet:py-4">
        <Brand light={false} />
        <div className="hidden items-center gap-8 tablet:flex">
          <nav aria-label="Main">
            <ul className="flex flex-row items-center gap-8">
              {mainNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="type-label inline-flex min-h-11 items-center transition-colors hover:text-mid">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button href={bookLink.href} variant="ink" size="sm">
            {bookLink.label}
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open menu"
          className="-mr-3 flex size-11 flex-col items-center justify-center gap-1.5 tablet:hidden"
        >
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-5 bg-current" />
        </button>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-cream backdrop:bg-ink"
      >
        <div className="mx-auto flex h-full w-full max-w-site flex-col px-5 tablet:px-(--section-px)">
          {/* The same row as the header, so the close button sits where the menu button was. */}
          <div className="flex shrink-0 items-center justify-between py-3">
            <Brand onClick={close} />
            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label="Close menu"
              className="relative -mr-3 flex size-11 items-center justify-center"
            >
              <span className="absolute h-px w-5 rotate-45 bg-cream" />
              <span className="absolute h-px w-5 -rotate-45 bg-cream" />
            </button>
          </div>

          <nav aria-label="Menu" className="my-auto flex flex-col py-8">
            {menuNav.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="group flex items-baseline gap-4 border-b border-cream/20 py-4 font-display text-[32px] leading-none tracking-[-0.04em] transition-colors hover:text-wash tablet:text-[52px]"
              >
                <span className="type-label text-cream/60 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Pinned to the bottom: Book Ross, full width on phones. */}
          <div className="flex flex-col pb-[max(20px,env(safe-area-inset-bottom))] tablet:flex-row tablet:justify-end tablet:pb-8">
            <Button href={bookLink.href} onClick={close} variant="cream" className="w-full tablet:w-auto">
              {bookLink.label}
              <ArrowUpRight />
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
