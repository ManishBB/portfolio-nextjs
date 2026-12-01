"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { experienceSection as s, type TraceBadge } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/cn";

const badgeTone: Record<TraceBadge, BadgeTone> = {
  ROLE: "default",
  AGENT: "violet",
  RAG: "teal",
  LLM: "info",
  PIPELINE: "warn",
  DB: "ok",
  API: "accent",
};

export function ExperienceTrace() {
  const [open, setOpen] = useState<string | null>(`${s.companies[0].company}-0`);
  const [ref, seen] = useInView<HTMLDivElement>({ once: true, threshold: 0.2 });
  let row = 0;

  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <div ref={ref} className="border border-line bg-term font-mono text-[12px] text-term-fg">
        <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-line px-4 py-2 text-[10px] uppercase tracking-wider text-term-muted sm:grid-cols-[1fr_7rem_8.5rem]">
          <span>span</span>
          <span className="hidden sm:block">metric</span>
          <span className="text-right">time</span>
        </div>
        <ul>
          {s.companies.map((c, ci) => {
            const r = row++;
            return (
              <li key={c.company} className={cn(ci > 0 && "border-t border-dashed border-line")}>
                <div
                  className={cn("grid grid-cols-[1fr_auto] items-center gap-4 px-4 pt-3 pb-1.5 sm:grid-cols-[1fr_7rem_8.5rem]", seen ? "anim-line-in" : "opacity-0")}
                  style={{ "--i": r } as React.CSSProperties}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate text-term-fg">{c.company}</span>
                    <span className="hidden truncate text-term-muted sm:inline">· {c.role}</span>
                  </span>
                  <span className="hidden sm:block" />
                  <span className="text-right text-[11px] text-term-muted">{c.dates}</span>
                </div>
                <ul>
                  {c.spans.map((sp, si) => {
                    const key = `${c.company}-${si}`;
                    const isOpen = open === key;
                    const last = si === c.spans.length - 1;
                    const ri = row++;
                    return (
                      <li key={key} className={seen ? "anim-line-in" : "opacity-0"} style={{ "--i": ri } as React.CSSProperties}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpen(isOpen ? null : key)}
                          className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-4 py-1.5 text-left hover:bg-muted sm:grid-cols-[1fr_7rem_8.5rem]"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="text-term-muted" aria-hidden>
                              {last ? "└─" : "├─"}
                            </span>
                            <ChevronRight
                              aria-hidden
                              className={cn("size-3 shrink-0 text-term-muted transition-transform", isOpen && "rotate-90")}
                            />
                            <span className="truncate">{sp.name}</span>
                            <Badge tone={badgeTone[sp.badge]}>{sp.badge}</Badge>
                          </span>
                          <span className="hidden text-term-ok sm:block">{sp.metric}</span>
                          <span className="text-right sm:hidden text-term-ok text-[11px]">{sp.metric}</span>
                          <span className="hidden sm:block" />
                        </button>
                        {isOpen && (
                          <p className="anim-line-in ml-[3.25rem] mr-4 mb-2 border-l border-line pl-3 font-sans text-[13px] font-light leading-relaxed text-term-fg/85">
                            {sp.detail}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line px-4 py-2.5">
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
