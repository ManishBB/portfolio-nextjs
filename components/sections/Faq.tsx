import { Plus } from "lucide-react";
import { faq } from "@/content/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Faq() {
  return (
    <section id="faq" className="border-t border-line" aria-labelledby="faq-title">
      <div className="shell grid md:grid-cols-[40%_60%]">
        <div className="px-5 pt-16 md:border-r md:border-line md:px-8 md:py-24">
          <SectionHeader title={<span id="faq-title">{faq.title}</span>} description={faq.description} className="mb-0 md:sticky md:top-[calc(var(--header-h)+2rem)]" />
        </div>
        <div className="px-5 py-10 md:px-8 md:py-24">
          <div className="mx-auto max-w-[46rem] border-t border-line">
            {faq.items.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-4 py-4 text-[14px] font-medium text-fg hover:text-fg-muted">
                  {item.q}
                  <Plus aria-hidden className="faq-icon size-4 shrink-0 text-fg-muted transition-transform duration-200" strokeWidth={1.5} />
                </summary>
                <p className="faq-body t-body pb-5 pr-8">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
