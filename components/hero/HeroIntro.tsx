import { hero } from "@/content/profile";

export function HeroIntro() {
  return (
    <div className="flex flex-col gap-4">
      <p className="t-label font-mono text-fg-muted [text-wrap:balance]">
        <span className="text-accent dark:text-accent-2">●</span> <span className="hidden sm:inline">{hero.eyebrowName} · </span>
        {hero.eyebrow}
      </p>
      <h1 className="t-h1 max-w-[17ch] text-fg">{hero.h1}</h1>
      <p className="t-body max-w-[34rem]">{hero.description}</p>
    </div>
  );
}
