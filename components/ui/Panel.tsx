import { cn } from "@/lib/cn";

/** Code / terminal window: traffic-light header + mono body. */
export function Panel({
  title,
  actions,
  children,
  className,
  bodyClassName,
}: {
  title?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div className={cn("border border-line bg-term text-term-fg", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-line px-3">
        <svg width="44" height="10" viewBox="0 0 44 10" aria-hidden className="shrink-0">
          <circle cx="5" cy="5" r="5" fill="var(--term-red)" />
          <circle cx="22" cy="5" r="5" fill="var(--term-yellow)" />
          <circle cx="39" cy="5" r="5" fill="var(--term-green)" />
        </svg>
        {title && <div className="truncate font-mono text-[11px] text-term-muted">{title}</div>}
        {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
      </div>
      <div className={cn("thin-scroll", bodyClassName)}>{children}</div>
    </div>
  );
}
