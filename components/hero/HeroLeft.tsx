import { HeroIntro } from "./HeroIntro";
import { CtaButtons } from "./CtaButtons";
import { AvailabilityChip } from "./AvailabilityChip";
import { StatsTicker } from "./StatsTicker";
import { LogoWall } from "./LogoWall";

export function HeroLeft() {
  return (
    <div className="flex w-full min-w-0 flex-col overflow-x-clip">
      <div className="hero-top flex flex-1 flex-col justify-center gap-7 px-6 pb-14 pt-16 lg:px-8 lg:py-10">
        <HeroIntro />
        <div className="flex flex-col gap-4">
          <CtaButtons />
          <AvailabilityChip />
        </div>
      </div>
      <StatsTicker />
      <LogoWall />
    </div>
  );
}
