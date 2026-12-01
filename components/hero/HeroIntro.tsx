import { hero } from "@/content/profile";

export function HeroIntro() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="t-h1 text-fg">{hero.h1}</h1>
      <p className="t-body max-w-[34rem]">{hero.description}</p>
    </div>
  );
}
