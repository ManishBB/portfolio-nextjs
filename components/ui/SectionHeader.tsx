import { cn } from "@/lib/cn";

export function SectionHeader({
  title,
  description,
  eyebrow,
  className,
  as: As = "h2",
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-2", className)}>
      {eyebrow && <div className="t-label font-mono text-fg-muted">{eyebrow}</div>}
      <As className="t-h2 text-fg">{title}</As>
      {description && <p className="t-body max-w-[38rem]">{description}</p>}
    </div>
  );
}
