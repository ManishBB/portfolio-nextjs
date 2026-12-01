import { cn } from "@/lib/cn";

/** Hairline grid: `gap:1px` over a border-coloured background. */
export function CardGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("hairline-grid border border-line", className)}>{children}</div>;
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-col gap-3 bg-bg p-5", className)}>{children}</div>;
}
