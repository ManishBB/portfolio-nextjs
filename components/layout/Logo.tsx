import Link from "next/link";
import { person } from "@/content/profile";

export function Logo() {
  return (
    <Link href="/" className="font-sans text-[15px] font-semibold tracking-[-0.02em] text-fg" aria-label={`${person.name} — home`}>
      {person.name}
      <span className="text-accent">.</span>
    </Link>
  );
}
