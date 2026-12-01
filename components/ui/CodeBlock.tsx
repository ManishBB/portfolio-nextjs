import { cacheLife } from "next/cache";
import { codeToHtml, createCssVariablesTheme } from "shiki";
import { cn } from "@/lib/cn";

const theme = createCssVariablesTheme({ name: "css-variables", variablePrefix: "--shiki-" });

/** Highlighting is deterministic per (code, lang) — cache it so it lands in the static shell. */
async function highlight(code: string, lang: string) {
  "use cache";
  cacheLife("max");
  return codeToHtml(code, { lang, theme });
}

/** Server component: Shiki highlighting recoloured through the terminal palette tokens. */
export async function CodeBlock({
  code,
  lang = "python",
  className,
}: {
  code: string;
  lang?: string;
  className?: string;
}) {
  const html = await highlight(code, lang);
  return <div className={cn("shiki-wrap", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
