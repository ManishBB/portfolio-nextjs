import { footer, person } from "@/content/profile";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell">
        <div className="grid gap-10 px-5 py-14 md:grid-cols-[268px_1fr] md:px-0 md:py-0">
          <div className="flex flex-col gap-3 md:border-r md:border-line md:p-8">
            <Logo />
            <p className="t-body text-[13px]">
              {person.role} · {person.location}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:p-8">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h2 className="t-label mb-3 font-mono uppercase text-fg-muted">{col.title}</h2>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http") || l.href === "/resume"
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-[13px] text-fg-muted hover:text-fg"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-line px-5 py-5 text-[12px] text-fg-muted md:px-8">{footer.copyright}</div>
      </div>
    </footer>
  );
}
