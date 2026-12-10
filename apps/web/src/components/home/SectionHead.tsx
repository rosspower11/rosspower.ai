import { cn } from "@rosspower/ui/lib/cn";

type SectionHeadProps = {
  id: string;
  /** The section's plain name: "Speaking", "About". */
  title: string;
  body?: string;
  className?: string;
};

/** The top of a section: its plain name as the serif title, and an optional line under it. */
export function SectionHead({ id, title, body, className }: SectionHeadProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <h2 id={id}>{title}</h2>
      {body ? <p className="type-p-lg max-w-[58ch] text-ink/80">{body}</p> : null}
    </div>
  );
}
