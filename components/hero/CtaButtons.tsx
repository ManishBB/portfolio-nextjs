"use client";

import { useEffect } from "react";
import { hero, person } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";

export const HIRE_HREF = `mailto:${person.email}?subject=${encodeURIComponent("Let's talk about a role")}`;

/** Primary + secondary CTAs. ⌘/Ctrl + Enter anywhere on the page triggers "Hire me". */
export function CtaButtons() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        window.location.href = HIRE_HREF;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        href={HIRE_HREF}
        variant="inverse"
        arrow
        aria-keyshortcuts="Meta+Enter Control+Enter"
        trailing={
          <Kbd className="ml-1">
            <span aria-hidden>⌘</span>
            <span aria-hidden>↵</span>
            <span className="sr-only">Command or Control + Enter</span>
          </Kbd>
        }
      >
        {hero.primaryCta}
      </Button>
      <Button href="/resume" external variant="outline" target="_blank" rel="noopener noreferrer">
        {hero.secondaryCta}
      </Button>
    </div>
  );
}
