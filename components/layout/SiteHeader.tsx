import { Suspense } from "react";
import { nav, person } from "@/content/profile";
import { Logo } from "./Logo";
import { NavIcon } from "./NavIcon";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { GithubButton, GithubStars } from "./GithubButton";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-[var(--header-h)] border-b border-line bg-bg/85 backdrop-blur-[12px]">
      <div className="shell flex h-full items-stretch">
        <div className="flex items-center px-5 md:w-[268px] md:shrink-0 md:border-r md:border-line">
          <Logo />
        </div>

        <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 px-3 md:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...("external" in item && item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="t-ui flex items-center gap-1.5 px-2.5 py-1.5 text-fg-muted hover:bg-muted hover:text-fg"
            >
              <NavIcon name={item.icon} className="size-3.5" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 px-4 md:px-5">
          <Button href={`mailto:${person.email}`} variant="outline" className="hidden md:inline-flex">
            Contact
          </Button>
          <div className="hidden sm:block">
            <GithubButton>
              <Suspense fallback={null}>
                <GithubStars />
              </Suspense>
            </GithubButton>
          </div>
          <ThemeToggle className="hidden md:flex" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
