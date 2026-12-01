import { logoWall } from "@/content/profile";
import { TechLogo } from "@/components/ui/TechLogo";

export function LogoWall() {
  return (
    <div>
      <h2 className="logo-label t-label flex h-9 items-center px-6 font-mono text-fg-muted lg:px-8">Stack I build with</h2>
      <ul className="hairline-grid grid-cols-5 border-t border-line" aria-label="Technologies">
        {logoWall.map((name) => (
          <li
            key={name}
            title={name}
            className="logo-cell group relative flex h-[clamp(40px,6.4vh,60px)] items-center justify-center hover:bg-muted"
          >
            <TechLogo
              name={name}
              size={22}
              priority
              className="transition-transform duration-200 group-hover:-translate-y-1.5"
            />
            <span className="pointer-events-none absolute bottom-1 font-mono text-[9.5px] text-fg-muted opacity-0 transition-opacity group-hover:opacity-100">
              {name}
            </span>
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
