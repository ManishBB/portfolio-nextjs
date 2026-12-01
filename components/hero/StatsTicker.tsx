import { stats } from "@/content/profile";
import { Marquee } from "@/components/ui/Marquee";
import { PixelMascot } from "./PixelMascot";

export function StatsTicker() {
  return (
    <div className="relative border-y border-line">
      <PixelMascot />
      <h2 className="sr-only">Highlights</h2>
      <ul className="sr-only">
        {stats.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <Marquee duration="30s" reverse className="h-10" trackClassName="h-full">
        {stats.map((s) => (
          <span key={s} aria-hidden className="t-label flex items-center gap-2 whitespace-nowrap px-5 text-fg-muted">
            <span className="size-1 bg-accent" />
            {s}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
