import { cacheLife } from "next/cache";

/** Total stars across the user's public repos. Cached and revalidated hourly. */
export async function getGithubStars(user: string): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) return null;
    const repos = (await res.json()) as { stargazers_count: number; fork: boolean }[];
    return repos.filter((r) => !r.fork).reduce((sum, r) => sum + r.stargazers_count, 0);
  } catch {
    return null;
  }
}

export function formatStars(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n);
}
