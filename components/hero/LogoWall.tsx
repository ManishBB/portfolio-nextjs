import {
  SiApachekafka,
  SiDocker,
  SiFastapi,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSupabase,
  SiTerraform,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import { logoWall } from "@/content/profile";

const ICONS: Record<string, React.ComponentType<{ size?: number; color?: string; title?: string }>> = {
  nodedotjs: SiNodedotjs,
  nestjs: SiNestjs,
  python: SiPython,
  fastapi: SiFastapi,
  react: SiReact,
  nextdotjs: SiNextdotjs,
  typescript: SiTypescript,
  langchain: SiLangchain,
  langgraph: SiLanggraph,
  postgresql: SiPostgresql,
  redis: SiRedis,
  apachekafka: SiApachekafka,
  docker: SiDocker,
  terraform: SiTerraform,
  mongodb: SiMongodb,
  supabase: SiSupabase,
};

export function LogoWall() {
  return (
    <div>
      <h2 className="logo-label t-label flex h-9 items-center px-6 font-mono text-fg-muted lg:px-8">Stack I ship with</h2>
      <ul className="hairline-grid grid-cols-5 border-t border-line" aria-label="Technologies">
        {logoWall.map((item) => {
          const Icon = item.icon ? ICONS[item.icon] : undefined;
          return (
            <li
              key={item.name}
              title={item.name}
              className="logo-cell group flex h-[clamp(40px,6.4vh,60px)] items-center justify-center gap-2 text-fg opacity-90 hover:bg-muted hover:opacity-100"
            >
              {Icon ? (
                <>
                  <Icon size={18} color="currentColor" />
                  <span className="sr-only">{item.name}</span>
                </>
              ) : (
                <span className="font-display text-[13px] font-semibold tracking-tight">{item.name}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
