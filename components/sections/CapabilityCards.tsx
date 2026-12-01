import { capabilitiesSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardGrid } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

function BarsGlyph() {
  const heights = [40, 72, 55, 90, 64, 80, 48];
  return (
    <div className="flex h-full items-end gap-1.5 px-1" aria-hidden>
      {heights.map((h, i) => (
        <span
          key={i}
          className="anim-bar w-2.5 bg-accent"
          style={{ height: `${h}%`, "--i": i } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

function ScanGlyph() {
  const lines = [92, 70, 84, 40, 76, 60];
  return (
    <div className="relative mx-auto h-full w-24 overflow-hidden border border-line bg-card p-2.5" aria-hidden>
      <div className="mb-2 h-4 w-8 border border-accent/50 bg-accent/10" />
      <div className="flex flex-col gap-1.5">
        {lines.map((w, i) => (
          <span key={i} className="h-[3px] bg-fg-muted/30" style={{ width: `${w}%` }} />
        ))}
      </div>
      <span className="anim-scan absolute inset-x-0 top-0 h-1/2" />
    </div>
  );
}

function ScoreGlyph({ value }: { value: string }) {
  return (
    <div className="flex h-full items-center gap-4" aria-hidden>
      <div className="relative grid size-16 place-items-center">
        <svg viewBox="0 0 64 64" className="absolute inset-0">
          <circle cx="32" cy="32" r="28" fill="none" stroke="var(--border)" strokeWidth="3" />
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            pathLength={100}
            strokeDasharray="94 100"
            transform="rotate(-90 32 32)"
          />
        </svg>
        <span className="font-mono text-[13px] text-fg">{value}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {["plan", "retrieve", "act"].map((n, i) => (
          <span key={n} className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <span className="anim-score size-1.5 bg-term-ok" style={{ animationDelay: `${i * 0.35}s` }} />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CapabilityCards() {
  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <CardGrid className="sm:grid-cols-3">
        {s.cards.map((c) => (
          <Card key={c.title}>
            <div className="mb-2 h-24 border-b border-dashed border-line pb-4">
              {c.glyph === "bars" && <BarsGlyph />}
              {c.glyph === "scan" && <ScanGlyph />}
              {c.glyph === "score" && <ScoreGlyph value={c.meta} />}
            </div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="t-h3 text-fg">{c.title}</h3>
              {c.glyph !== "score" && <Badge tone={c.glyph === "bars" ? "ok" : "violet"}>{c.meta}</Badge>}
            </div>
            <p className="t-body text-[13px]">{c.body}</p>
          </Card>
        ))}
      </CardGrid>
    </InView>
  );
}
