"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { nav, person } from "@/content/profile";
import { NavIcon } from "./NavIcon";
import { ThemeToggle } from "./ThemeToggle";
import { buttonClass } from "@/components/ui/Button";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="grid size-9 place-items-center border border-line text-fg md:hidden"
      >
        {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
      </button>
      {open &&
        createPortal(
        <div
          id="mobile-menu"
          className="anim-sheet-in fixed inset-x-0 bottom-0 top-[var(--header-h)] z-50 flex flex-col overflow-y-auto border-t border-line bg-bg md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                {...("external" in item && item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center gap-3 border-b border-line px-5 py-4 text-[15px] text-fg hover:bg-muted"
              >
                <NavIcon name={item.icon} className="size-4 text-fg-muted" />
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 border-t border-line p-5">
            <a href={`mailto:${person.email}`} className={buttonClass("inverse", "flex-1")}>
              Contact
            </a>
            <ThemeToggle />
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
