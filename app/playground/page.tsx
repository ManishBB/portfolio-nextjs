import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Kbd";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Terminal } from "@/components/ui/Terminal";
import { Card, CardGrid } from "@/components/ui/Card";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MascotSvg } from "@/components/hero/PixelMascot";
import { agentsSection, stats } from "@/content/profile";

export const metadata: Metadata = { title: "Playground", robots: { index: false, follow: false } };

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-4 border-b border-line p-6 md:grid-cols-[10rem_1fr]">
      <div className="t-label font-mono uppercase text-fg-muted">{title}</div>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  );
}

/** Primitive gallery (§12 phase 2) — check every piece in dark and light. */
export default function Playground() {
  return (
    <div className="shell">
      <div className="flex items-center justify-between border-b border-line p-6">
        <SectionHeader title="Playground" description="Every primitive from §8, in one place." className="mb-0" />
        <ThemeToggle />
      </div>
      <Row title="Type">
        <div className="flex flex-col gap-2">
          <div className="t-h1">H1 Full Stack & AI Engineer</div>
          <div className="t-h2">H2 Agents in production.</div>
          <div className="t-h3">H3 Card title</div>
          <p className="t-body">Body — light 300 in muted grey with pretty wrapping.</p>
          <div className="t-label">Ticker / label 12px</div>
          <div className="t-code">code / terminal 12px mono</div>
        </div>
      </Row>
      <Row title="Button">
        <Button variant="inverse" arrow trailing={<Kbd className="ml-1">⌘ ↵</Kbd>}>
          Get in touch
        </Button>
        <Button variant="outline">View resume</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="outline" disabled>
          Disabled
        </Button>
      </Row>
      <Row title="Badge">
        {(["default", "accent", "ok", "warn", "info", "violet", "teal"] as const).map((t) => (
          <Badge key={t} tone={t}>
            {t}
          </Badge>
        ))}
      </Row>
      <Row title="Panel + Code">
        <Panel title={agentsSection.filename} className="w-full max-w-2xl" bodyClassName="max-h-72 overflow-auto">
          <CodeBlock code={agentsSection.code} />
        </Panel>
      </Row>
      <Row title="Terminal">
        <Terminal className="w-full max-w-2xl" title="zsh" command={agentsSection.command} lines={agentsSection.lines} />
      </Row>
      <Row title="CardGrid">
        <CardGrid className="w-full sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <h3 className="t-h3">Card {i}</h3>
              <p className="t-body">Hairline grid via gap:1px.</p>
            </Card>
          ))}
        </CardGrid>
      </Row>
      <Row title="Marquee">
        <Marquee className="w-full border-y border-line py-2">
          {stats.map((s) => (
            <span key={s} className="t-label px-4 text-fg-muted">
              • {s}
            </span>
          ))}
        </Marquee>
      </Row>
      <Row title="Mascot">
        <MascotSvg size={64} />
        <MascotSvg size={32} walking={false} />
      </Row>
    </div>
  );
}
