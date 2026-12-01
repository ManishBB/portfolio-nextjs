"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/cn";

/** Two-segment sun/moon toggle. Active state comes from the `.dark` class (no hydration flash). */
export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();
  const seg =
    "grid size-[30px] place-items-center text-fg-muted hover:text-fg [&>svg]:size-3.5";
  return (
    <div role="group" aria-label="Color theme" className={cn("flex border border-line", className)}>
      <button
        type="button"
        aria-label="Light theme"
        onClick={() => setTheme("light")}
        className={cn(seg, "bg-muted text-fg dark:bg-transparent dark:text-fg-muted")}
      >
        <Sun strokeWidth={1.75} aria-hidden />
      </button>
      <button
        type="button"
        aria-label="Dark theme"
        onClick={() => setTheme("dark")}
        className={cn(seg, "border-l border-line dark:bg-muted dark:text-fg")}
      >
        <Moon strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}
