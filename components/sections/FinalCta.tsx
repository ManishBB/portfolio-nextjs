import { finalCta, person } from "@/content/profile";
import { Button } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MascotSvg } from "@/components/hero/PixelMascot";

export function FinalCta() {
  return (
    <section className="border-t border-line" aria-labelledby="cta-title">
      <div className="shell relative overflow-hidden bg-[image:var(--fade)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]"
        />
        <div className="relative flex flex-col items-center gap-5 px-5 py-24 text-center md:py-32">
          <MascotSvg size={40} walking={false} />
          <h2 id="cta-title" className="t-h1 max-w-[18ch] text-fg">
            {finalCta.title}
          </h2>
          <p className="t-body max-w-[34rem]">{finalCta.description}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <Button href={`mailto:${person.email}`} variant="inverse" arrow>
              {finalCta.primary}
            </Button>
            <Button href={person.links.linkedin} variant="outline">
              <LinkedInIcon className="size-3.5" />
              LinkedIn
            </Button>
            <Button href={person.links.github} variant="outline">
              <GitHubIcon className="size-3.5" />
              GitHub
            </Button>
          </div>
          <p className="font-mono text-[11px] text-fg-muted">{person.email}</p>
        </div>
      </div>
    </section>
  );
}
