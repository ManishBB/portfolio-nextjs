"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { experienceSection as s, type OrgTag } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

const tagTone: Record<OrgTag, BadgeTone> = {
  GenAI: "violet",
  "AI SaaS": "teal",
  SaaS: "info",
  "E-commerce": "warn",
};

const COLS = "grid grid-cols-[1fr_auto] items-center gap-4 sm:grid-cols-[1fr_7rem_8.5rem]";

/** Work history as a trace: each organisation is a root span; open it to see what I worked on. */
export function ExperienceTrace() {
  const [open, setOpen] = useState<string | null>(s.companies[0].company);
  const [ref, seen] = useInView<HTMLDivElement>({ once: true, threshold: 0.2 });

  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <div ref={ref} className="border border-line bg-term font-mono text-[12px] text-term-fg">
        <div className={cn(COLS, "border-b border-line px-4 py-2 text-[10px] uppercase tracking-wider text-term-muted")}>
          <span>organisation</span>
          <span className="hidden sm:block">signal</span>
          <span className="text-right">time</span>
        </div>
        <ul>
          {s.companies.map((c, i) => {
            const isOpen = open === c.company;
            const panelId = `org-${i}`;
            return (
              <li
                key={c.company}
                className={cn(i > 0 && "border-t border-dashed border-line", seen ? "anim-line-in" : "opacity-0")}
                style={{ "--i": i } as React.CSSProperties}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : c.company)}
                  className={cn(COLS, "w-full px-4 py-3 text-left hover:bg-muted")}
                >
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                      <ChevronRight
                        aria-hidden
                        className={cn("size-3 shrink-0 text-term-muted transition-transform", isOpen && "rotate-90")}
                      />
                      <span className="text-term-fg">{c.company}</span>
                      <span className="hidden text-term-muted sm:inline">· {c.role}</span>
                      <Badge tone={tagTone[c.tag]}>{c.tag}</Badge>
                    </span>
                    <span className="pl-5 text-[11px] text-term-muted sm:hidden">
                      {c.role} · <span className="text-term-ok">{c.metric}</span>
                    </span>
                  </span>
                  <span className="hidden text-term-ok sm:block">{c.metric}</span>
                  <span className="self-start whitespace-nowrap pt-px text-right text-[11px] text-term-muted sm:self-auto sm:pt-0">
                    {c.dates}
                  </span>
                </button>
                {isOpen && (
                  <ul id={panelId} className="pb-3 pl-3 pr-4 sm:pl-4">
                    {c.highlights.map((h, hi) => (
                      <li
                        key={h}
                        className="anim-line-in grid grid-cols-[1.75rem_1fr] font-sans text-[13px] font-light leading-relaxed text-term-fg/85"
                        style={{ "--i": hi } as React.CSSProperties}
                      >
                        <span aria-hidden className="font-mono text-term-muted">
                          {hi === c.highlights.length - 1 ? "└─" : "├─"}
                        </span>
                        <span className="py-0.5">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2.5">
          <span className="anim-live-dot size-1.5 bg-term-ok" aria-hidden />
          <span className="text-term-muted">{s.footer.label}</span>
          <span className="text-term-fg">{s.footer.value}</span>
          <Badge tone="ok" className="ml-auto">
            {s.footer.badge}
          </Badge>
        </div>
      </div>
    </InView>
  );
}
