import { cn } from "@/lib/cn";

export function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center gap-0.5 border border-current/25 px-1 font-mono text-[11px] font-normal leading-[16px] opacity-70",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
