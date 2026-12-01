"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Panel } from "./Panel";
import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/cn";

export type TerminalLine = {
  text: string;
  tone?: "ok" | "warn" | "muted" | "info" | "default";
  delay?: number;
};

const toneClass: Record<NonNullable<TerminalLine["tone"]>, string> = {
  ok: "text-term-ok",
  warn: "text-term-warn",
  muted: "text-term-muted",
  info: "text-term-info",
  default: "text-term-fg",
};

/** Types `lines` out one by one. Auto-runs when first scrolled into view; the Run button replays. */
export function Terminal({
  title,
  command,
  lines,
  runLabel = "Run",
  className,
}: {
  title: string;
  command: string;
  lines: readonly TerminalLine[];
  runLabel?: string;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.25 });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const start = useCallback(() => {
    clear();
    setRun((r) => r + 1);
    if (reduced) {
      setShown(lines.length);
      setRunning(false);
      return;
    }
    setShown(0);
    setRunning(true);
    let at = 350;
    lines.forEach((line, i) => {
      at += line.delay ?? 300;
      timers.current.push(
        window.setTimeout(() => {
          setShown(i + 1);
          if (i === lines.length - 1) setRunning(false);
        }, at),
      );
    });
  }, [lines, reduced]);

  useEffect(() => {
    if (!inView) return;
    // Kick off the first run once the panel is visible (one-shot trigger, see §7).
    const t = window.setTimeout(start, 0);
    return () => window.clearTimeout(t);
  }, [inView, start]);

  useEffect(() => clear, []);

  const done = !running && shown === lines.length && run > 0;

  return (
    <div ref={ref} className={className}>
      <Panel
        title={title}
        actions={
          <button
            type="button"
            onClick={start}
            disabled={running}
            className="inline-flex items-center gap-1.5 border border-line bg-bg px-2 py-1 font-mono text-[11px] text-fg hover:border-line-hover disabled:opacity-50"
          >
            {done ? <RotateCcw className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
            {done ? "Replay" : runLabel}
          </button>
        }
        bodyClassName="min-h-[248px] px-3 py-3 sm:px-4 sm:py-3.5"
      >
        <div className="t-code text-[11px] sm:text-[12px]" role="log" aria-live="polite" aria-busy={running}>
          <div className="text-term-fg">
            <span className="text-term-teal">~/agents</span> <span className="text-term-violet">$</span> {command}
          </div>
          {lines.slice(0, shown).map((line, i) => (
            <div key={`${run}-${i}`} className={cn("anim-line-in whitespace-pre-wrap [overflow-wrap:anywhere] sm:whitespace-pre", toneClass[line.tone ?? "default"])}>
              {line.text}
            </div>
          ))}
          {running && (
            <div className="flex items-center gap-2 text-term-muted">
              <span
                aria-hidden
                className="anim-spin inline-block size-3 rounded-full! border-[1.5px] border-term-muted/30 border-t-term-info"
              />
              <span>working</span>
            </div>
          )}
          {!running && (
            <div className="text-term-fg">
              <span className="text-term-teal">~/agents</span> <span className="text-term-violet">$</span>{" "}
              <span aria-hidden className="anim-cursor inline-block h-[13px] w-[7px] translate-y-[2px] bg-term-fg" />
            </div>
          )}
        </div>
      </Panel>
    </div>
  );
}
