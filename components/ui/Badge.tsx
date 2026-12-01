import { cn } from "@/lib/cn";

const tones = {
  default: "text-fg-muted border-line",
  accent: "text-accent dark:text-accent-2 border-accent/40",
  ok: "text-term-ok border-term-ok/40",
  warn: "text-term-warn border-term-warn/40",
  info: "text-term-info border-term-info/40",
  violet: "text-term-violet border-term-violet/40",
  teal: "text-term-teal border-term-teal/40",
} as const;

export type BadgeTone = keyof typeof tones;

export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-1.5 font-mono text-[10px] uppercase leading-[18px] tracking-wider",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
