import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@rosspower/ui/lib/cn";

/**
 * rosspower.ai buttons, as on aipowered.xyz: small mono capitals in a square 1px box.
 * Filled ones empty on hover and outlined ones fill. The colours come from the theme, so the
 * same button is right on charcoal, on paper and inside a flipped band.
 */
const variants = {
  accent: "",
  cream: "",
  ink: "",
  outline: "btn-ghost",
  "outline-light": "btn-ghost",
} as const;

export type ButtonVariant = keyof typeof variants;

/** The classes, for a <button> or <a> that isn't a Next link. */
export const buttonClass = (variant: ButtonVariant = "ink", size: "md" | "sm" = "md") =>
  cn("btn", size === "sm" && "btn-sm", variants[variant]);

type ButtonProps = ComponentPropsWithoutRef<typeof Link> & { variant?: ButtonVariant; size?: "md" | "sm" };

export function Button({ variant = "ink", size = "md", className, ...rest }: ButtonProps) {
  return <Link className={cn(buttonClass(variant, size), className)} {...rest} />;
}
