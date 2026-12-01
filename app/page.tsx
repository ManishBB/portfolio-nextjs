import { SplitStage } from "@/components/layout/SplitStage";
import { HeroLeft } from "@/components/hero/HeroLeft";
import { SectionAgents } from "@/components/sections/SectionAgents";
import { CapabilityCards } from "@/components/sections/CapabilityCards";
import { ArchitectureCards } from "@/components/sections/ArchitectureCards";
import { ExperienceTrace } from "@/components/sections/ExperienceTrace";
import { ProjectsDemo } from "@/components/sections/ProjectsDemo";
import { HowIWork } from "@/components/sections/HowIWork";
import { StackGrid } from "@/components/sections/StackGrid";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Recognition } from "@/components/sections/Recognition";

export default function Home() {
  return (
    <>
      <SplitStage
        left={<HeroLeft />}
        right={
          <>
            <SectionAgents />
            <CapabilityCards />
            <ArchitectureCards />
            <ExperienceTrace />
            <ProjectsDemo />
            <HowIWork />
            <StackGrid />
          </>
        }
      />
      {/* §5.3 — below the stage: FAQ → CTA → marquee → footer */}
      <Faq />
      <FinalCta />
      <Recognition />
    </>
  );
}
