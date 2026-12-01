"use client";

import { useEffect } from "react";
import { hero, person } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";

export const CONTACT_HREF = `mailto:${person.email}?subject=${encodeURIComponent(hero.contactSubject)}`;

/** Primary + secondary CTAs. ⌘/Ctrl + Enter anywhere on the page opens a new email (spec §11.7). */
export function CtaButtons() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        window.location.href = CONTACT_HREF;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        href={CONTACT_HREF}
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
