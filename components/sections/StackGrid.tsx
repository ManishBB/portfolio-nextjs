import { stackSection as s } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechLogo } from "@/components/ui/TechLogo";

export function StackGrid() {
  return (
    <InView id={s.id} className="pane-section" aria-labelledby={`${s.id}-title`}>
      <SectionHeader title={<span id={`${s.id}-title`}>{s.title}</span>} description={s.description} />
      <dl className="hairline-grid border border-line">
        {s.groups.map((g) => (
          <div key={g.label} className="grid gap-x-4 gap-y-2 p-4 sm:grid-cols-[8.5rem_1fr]">
            <dt className="t-label pt-1 font-mono uppercase text-fg-muted">{g.label}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="inline-flex items-center gap-1.5 border border-line bg-card px-2 py-1 text-[12.5px] leading-none text-fg hover:border-line-hover"
                >
                  <TechLogo name={it} size={14} />
                  {it}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </InView>
  );
}
