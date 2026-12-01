"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Briefcase, ChevronDown, Mail } from "lucide-react";
import { hero, person } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

const links = [
  { label: "Email", sub: person.email, href: `mailto:${person.email}`, Icon: Mail },
  { label: "LinkedIn", sub: "in/manishbhamare7224", href: person.links.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", sub: `@${person.links.githubUser}`, href: person.links.github, Icon: GitHubIcon },
  { label: "Naukri", sub: "Job profile", href: person.links.naukri, Icon: Briefcase },
].filter((l) => l.href);

export function AvailabilityChip() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative w-fit">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="availability-menu"
        onClick={() => setOpen((o) => !o)}
        className="t-label flex items-center gap-2 py-1 text-left text-fg-muted hover:text-fg"
      >
        <span className="anim-live-dot size-1.5 shrink-0 bg-ok" aria-hidden />
        <span>{hero.availability}</span>
        <ChevronDown aria-hidden className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul
          id="availability-menu"
          className="anim-menu-in absolute left-0 top-full z-30 mt-1 w-72 border border-line bg-popover py-1"
        >
          {links.map(({ label, sub, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-3 px-3 py-2 hover:bg-muted"
              >
                <Icon className="size-3.5 text-fg-muted" aria-hidden />
                <span className="flex flex-col">
                  <span className="text-[13px] text-fg">{label}</span>
                  <span className="font-mono text-[11px] text-fg-muted">{sub}</span>
                </span>
                <ArrowUpRight aria-hidden className="ml-auto size-3.5 text-fg-muted opacity-0 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
