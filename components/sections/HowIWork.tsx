import { howIWorkSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";

const C = 110;
const R = 78;
// Nodes at top / right / bottom / left, travelling clockwise.
const nodes = [
  { x: C, y: C - R },
  { x: C + R, y: C },
  { x: C, y: C + R },
  { x: C - R, y: C },
];
// Arrowheads at 45° between nodes, pointing along the clockwise tangent.
const arrows = [45, 135, 225, 315].map((deg) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: C + R * Math.cos(rad), y: C + R * Math.sin(rad), rot: deg };
});

export function HowIWork() {
  const circle = `M ${C} ${C - R} A ${R} ${R} 0 1 1 ${C - 0.01} ${C - R} Z`;
  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <div className="grid items-center gap-8 border border-line p-6 sm:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 220 220" className="mx-auto w-full max-w-[220px]" aria-hidden>
          <path d={circle} fill="none" stroke="var(--border)" strokeWidth="1" />
          <path
            d={circle}
            fill="none"
            stroke="var(--accent-2)"
            strokeWidth="1.5"
            pathLength={100}
            strokeDasharray="6 4"
            className="anim-arc"
          />
          {arrows.map((a, i) => (
            <g key={a.rot} transform={`translate(${a.x} ${a.y}) rotate(${a.rot})`}>
              <path d="M -4 -4 L 2 0 L -4 4" fill="none" stroke="var(--accent)" strokeWidth="1.5" className="anim-arrow" style={{ "--i": i } as React.CSSProperties} />
            </g>
          ))}
          {nodes.map((n, i) => (
            <g key={i}>
              <rect x={n.x - 30} y={n.y - 11} width="60" height="22" fill="var(--bg)" stroke="var(--border)" />
              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                style={{ fontSize: 10, fontFamily: "var(--font-mono)", fill: "var(--fg)" }}
              >
                {s.steps[i].name}
              </text>
            </g>
          ))}
          <text x={C} y={C + 4} textAnchor="middle" style={{ fontSize: 9, fontFamily: "var(--font-mono)", fill: "var(--fg-muted)" }}>
            ↻ repeat
          </text>
        </svg>
        <ol className="flex flex-col gap-4">
          {s.steps.map((st, i) => (
            <li key={st.name} className="grid grid-cols-[2rem_1fr] gap-2">
              <span className="font-mono text-[11px] leading-[1.9] text-accent dark:text-accent-2">0{i + 1}</span>
              <div>
                <h3 className="t-h3 text-fg">{st.name}</h3>
                <p className="t-body text-[13px]">{st.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </InView>
  );
}
