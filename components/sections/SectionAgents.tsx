import { agentsSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Panel } from "@/components/ui/Panel";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Terminal } from "@/components/ui/Terminal";
import { Badge } from "@/components/ui/Badge";

export function SectionAgents() {
  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <div className="flex flex-col gap-4">
        <Panel title={s.filename} actions={<Badge tone="violet">LangGraph</Badge>} bodyClassName="sm:max-h-[340px] sm:overflow-auto">
          <CodeBlock code={s.code} lang="python" />
        </Panel>
        <Terminal title={s.terminalTitle} command={s.command} lines={s.lines} runLabel={s.runLabel} />
      </div>
    </InView>
  );
}
