import { architectureSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardGrid } from "@/components/ui/Card";

const label = { fontSize: 11, fontFamily: "var(--font-mono)", fill: "var(--fg-muted)" } as const;
const v = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Node({ x, y, text, i }: { x: number; y: number; text: string; i: number }) {
  const w = text.length * 6.6 + 16;
  return (
    <g>
      <rect x={x - w / 2} y={y - 9} width={w} height={18} fill="var(--card)" stroke="var(--border)" />
      <rect x={x - w / 2 - 3} y={y - 2} width={4} height={4} fill="var(--accent)" className="anim-node" style={v(i)} />
      <text x={x + 2} y={y + 3.8} textAnchor="middle" style={label}>
        {text}
      </text>
    </g>
  );
}

function DagDiagram() {
  const edges = [
    "M120 27 L46 51", "M120 27 L120 51", "M120 27 L194 51",
    "M46 69 L120 93", "M120 69 L120 93", "M194 69 L120 93",
  ];
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden>
      {edges.map((d, i) => (
        <path key={d} d={d} stroke="var(--accent-2)" strokeWidth="1" fill="none" className="anim-edge" style={v(i)} />
      ))}
      <Node x={120} y={18} text="supervisor" i={0} />
      <Node x={46} y={60} text="retriever" i={1} />
      <Node x={120} y={60} text="tools" i={2} />
      <Node x={194} y={60} text="writer" i={3} />
      <Node x={120} y={102} text="judge" i={4} />
    </svg>
  );
}

function Box({ children, accent }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <div
      className={`shrink-0 border px-2 py-1.5 font-mono text-[10px] leading-none ${
        accent ? "border-accent/50 bg-accent/10 text-fg" : "border-line bg-card text-fg-muted"
      }`}
    >
      {children}
    </div>
  );
}

function Connector({ i }: { i: number }) {
  return (
    <div className="relative h-px min-w-4 flex-1 bg-line" aria-hidden>
      <div className="anim-flow absolute inset-0" style={v(i)}>
        <span className="absolute -left-[3px] -top-[2.5px] size-1.5 bg-accent-2" />
      </div>
    </div>
  );
}

function RagDiagram() {
  return (
    <div className="flex h-full items-center" aria-hidden>
      <Box>docs</Box>
      <Connector i={0} />
      <Box>embed</Box>
      <Connector i={1} />
      <Box>vector db</Box>
      <Connector i={2} />
      <Box accent>LLM</Box>
    </div>
  );
}

function QueueDiagram() {
  return (
    <div className="flex h-full items-center" aria-hidden>
      <Box>API</Box>
      <Connector i={0} />
      <div className="flex shrink-0 flex-col items-center gap-1">
        <div className="flex gap-0.5 border border-accent/50 bg-accent/10 p-1">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="anim-node size-2 bg-accent" style={v(k)} />
          ))}
        </div>
        <span className="font-mono text-[9px] text-fg-muted">kafka · celery</span>
      </div>
      <div className="flex flex-1 flex-col gap-5">
        <div className="flex items-center">
          <Connector i={1} />
          <Box>worker</Box>
        </div>
        <div className="flex items-center">
          <Connector i={2} />
          <Box>worker</Box>
        </div>
      </div>
    </div>
  );
}

function ForkDiagram() {
  const routes = ["M112 56 C144 56 150 18 180 18", "M112 56 L180 56", "M112 56 C144 56 150 94 180 94"];
  return (
    <svg viewBox="0 0 240 112" className="h-full w-full" aria-hidden>
      <path d="M44 56 L56 56" stroke="var(--border)" fill="none" />
      {routes.map((d, i) => (
        <path key={d} d={d} stroke="var(--accent-2)" strokeWidth="1" fill="none" className="anim-edge" style={v(i * 2)} />
      ))}
      <Node x={26} y={56} text="pay" i={0} />
      <Node x={84} y={56} text="router" i={1} />
      <Node x={204} y={18} text="psp·a" i={2} />
      <Node x={204} y={56} text="psp·b" i={4} />
      <Node x={204} y={94} text="psp·c" i={6} />
    </svg>
  );
}

const DIAGRAMS = { dag: DagDiagram, rag: RagDiagram, queue: QueueDiagram, fork: ForkDiagram };

export function ArchitectureCards() {
  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <CardGrid className="sm:grid-cols-2">
        {s.cards.map((c) => {
          const D = DIAGRAMS[c.diagram];
          return (
            <Card key={c.title}>
              <div className="mb-2 h-32 bg-[image:var(--fade)] p-2">
                <D />
              </div>
              <h3 className="t-h3 text-fg">{c.title}</h3>
              <p className="t-body text-[13px]">{c.body}</p>
            </Card>
          );
        })}
      </CardGrid>
    </InView>
  );
}
