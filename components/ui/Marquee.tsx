import { cn } from "@/lib/cn";

/** Duplicates its children once and slides the track by -50% forever. Pauses on hover. */
export function Marquee({
  children,
  duration = "30s",
  reverse,
  className,
  trackClassName,
  label,
}: {
  children: React.ReactNode;
  duration?: string;
  reverse?: boolean;
  className?: string;
  trackClassName?: string;
  label?: string;
}) {
  return (
    <div className={cn("marquee relative overflow-hidden", className)} aria-label={label} role={label ? "region" : undefined}>
      <div
        className={cn("anim-marquee flex w-max", reverse && "reverse", trackClassName)}
        style={{ "--marquee-dur": duration } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
