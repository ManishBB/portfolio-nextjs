import { Star } from "lucide-react";
import { formatStars, getGithubStars } from "@/lib/github";
import { person } from "@/content/profile";
import { buttonClass } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/BrandIcons";

export async function GithubStars() {
  const stars = await getGithubStars(person.links.githubUser);
  if (stars === null) return null;
  return (
    <span className="flex items-center gap-1 border-l border-line pl-2 text-fg-muted">
      <Star className="size-3" aria-hidden strokeWidth={1.75} />
      <span className="tabular-nums">{formatStars(stars)}</span>
      <span className="sr-only">stars</span>
    </span>
  );
}

export function GithubButton({ children }: { children?: React.ReactNode }) {
  return (
    <a
      href={person.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass("outline")}
    >
      <GitHubIcon className="size-3.5" />
      GitHub
      {children}
    </a>
  );
}
