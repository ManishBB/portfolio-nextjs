import { Award } from "lucide-react";
import { recognition } from "@/content/profile";
import { InView } from "@/components/ui/InView";
import { Marquee } from "@/components/ui/Marquee";

export function Recognition() {
  return (
    <InView className="border-t border-line" aria-labelledby="recognition-title">
      <div className="shell py-14">
        <h2 id="recognition-title" className="t-h2 mb-6 px-5 text-center text-fg md:px-8">
          {recognition.title}
        </h2>
        <ul className="sr-only">
          {recognition.items.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Marquee duration="80s" className="border-y border-line [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          {recognition.items.map((r) => (
            <span key={r} aria-hidden className="flex items-center gap-2.5 whitespace-nowrap border-r border-line px-6 py-4 text-[13px] text-fg">
              <Award className="size-3.5 text-accent" strokeWidth={1.75} />
              {r}
            </span>
          ))}
        </Marquee>
      </div>
    </InView>
  );
}
