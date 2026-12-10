import { cn } from "@rosspower/ui/lib/cn";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
  /** Render as a heading when the label is the only title of its section. */
  as?: "span" | "h2" | "h3";
};

/** Section label: small monospace, sentence case, as on Ross's one-pager. */
export function Eyebrow({ children, className, as: Tag = "span" }: EyebrowProps) {
  return <Tag className={cn("type-label block text-ink/70", className)}>{children}</Tag>;
}
