"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { projectsSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Panel } from "@/components/ui/Panel";
import { TechLogo } from "@/components/ui/TechLogo";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** A chat turn "generates" the project cards: typing dots → cards appear (turn-appear). */
export function ProjectsDemo() {
  const [ref, seen] = useInView<HTMLDivElement>({ once: true, threshold: 0.35 });
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "thinking" | "done">("idle");
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!seen) return;
    const t1 = window.setTimeout(() => setPhase(reduced ? "done" : "thinking"), 0);
    const t2 = reduced ? 0 : window.setTimeout(() => setPhase("done"), 1400);
    return () => {
      window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
    };
  }, [seen, reduced, run]);

  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <div ref={ref}>
        <Panel
          title="chat — portfolio"
          actions={
            <button
              type="button"
              onClick={() => {
                setPhase("idle");
                setRun((r) => r + 1);
              }}
              disabled={phase !== "done"}
              className="inline-flex items-center gap-1.5 border border-line bg-bg px-2 py-1 font-mono text-[11px] text-fg hover:border-line-hover disabled:opacity-50"
            >
              <RotateCcw className="size-3" aria-hidden />
              Regenerate
            </button>
          }
          bodyClassName="flex min-h-[320px] flex-col gap-4 p-4"
        >
          <div className="ml-auto max-w-[80%] border border-line bg-bg px-3 py-2 text-[13px] text-fg">{s.prompt}</div>

          {phase === "thinking" && (
            <div className="flex items-center gap-1.5 px-1 py-2" role="status" aria-label="Generating">
              {[0, 1, 2].map((i) => (
                <span key={i} className="anim-pulse-dot size-1.5 bg-term-muted" />
              ))}
            </div>
          )}

          {phase === "done" && (
            <div key={run} className="grid gap-3 sm:grid-cols-2">
              {s.projects.map((p, i) => (
                <article
                  key={p.name}
                  className="anim-turn-appear flex flex-col gap-3 border border-line bg-bg p-4"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="t-h3 text-fg">{p.name}</h3>
                      <p className="font-mono text-[11px] text-fg-muted">{p.tagline}</p>
                    </div>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.name} on GitHub`}
                      className="grid size-7 place-items-center border border-line text-fg-muted hover:border-line-hover hover:text-fg"
                    >
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </div>
                  <p className="t-body text-[13px]">{p.body}</p>
                  <div className="mt-auto flex flex-wrap gap-1">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 border border-line px-1.5 py-0.5 font-mono text-[10.5px] text-fg-muted"
                      >
                        <TechLogo name={t} size={12} />
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </Panel>
      </div>
    </InView>
  );
}
