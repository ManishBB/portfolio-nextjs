import Image from "next/image";
import {
  ArrowLeftRight,
  Cable,
  Database,
  FileSearch,
  Gauge,
  GitBranch,
  Images,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { TECH_ICONS } from "@/lib/techIcons";
import { cn } from "@/lib/cn";

/** Concepts that have no brand logo get a thin accent-coloured glyph instead. */
const CONCEPTS: Record<string, LucideIcon> = {
  SQL: Database,
  REST: ArrowLeftRight,
  WebSockets: Cable,
  RAG: FileSearch,
  "Multimodal RAG": Images,
  "LLM evals": Gauge,
  Guardrails: ShieldCheck,
  "CI/CD": GitBranch,
};

export function hasTechLogo(name: string) {
  return name in TECH_ICONS || name in CONCEPTS;
}

/** Full-colour logo for a technology (decorative — pair it with visible or sr-only text). */
export function TechLogo({
  name,
  size = 16,
  priority,
  className,
}: {
  name: string;
  size?: number;
  priority?: boolean;
  className?: string;
}) {
  const icon = TECH_ICONS[name];
  if (icon) {
    return (
      <Image
        src={icon.src}
        alt=""
        aria-hidden
        width={size}
        height={size}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        unoptimized
        className={cn("shrink-0 object-contain", icon.dark && "dark:invert dark:hue-rotate-180", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  const Glyph = CONCEPTS[name];
  if (Glyph) {
    return (
      <Glyph
        aria-hidden
        strokeWidth={1.75}
        className={cn("shrink-0 text-accent dark:text-accent-2", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  return null;
}
