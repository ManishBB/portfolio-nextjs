/**
 * Full-colour brand logos, keyed by the display name used in content/profile.ts.
 * Files live in /public/icons. Sources: devicon (MIT), @lobehub/icons (MIT), simple-icons (CC0),
 * and each project's official GitHub avatar for Pinecone, Chroma and Strands.
 *
 * `dark: true` marks logos that are black / very dark: in dark mode they get
 * `invert + hue-rotate(180deg)`, which flips lightness while keeping the brand hue.
 */
export type TechIcon = { src: string; dark?: boolean };

const svg = (name: string, dark?: boolean): TechIcon => ({ src: `/icons/${name}.svg`, dark });
const png = (name: string, dark?: boolean): TechIcon => ({ src: `/icons/${name}.png`, dark });

export const TECH_ICONS: Record<string, TechIcon> = {
  // Languages
  TypeScript: svg("typescript"),
  JavaScript: svg("javascript"),
  Python: svg("python"),
  Java: svg("java"),
  // Backend
  "Node.js": svg("nodejs"),
  NestJS: svg("nestjs"),
  Express: svg("express", true),
  FastAPI: svg("fastapi"),
  GraphQL: svg("graphql"),
  Celery: svg("celery"),
  Kafka: svg("apachekafka", true),
  Stripe: svg("stripe"),
  // Frontend
  React: svg("react"),
  "Next.js": svg("nextjs"),
  Zustand: svg("zustand"),
  Tailwind: svg("tailwindcss"),
  "shadcn/ui": svg("shadcn", true),
  MUI: svg("materialui"),
  // AI
  LangGraph: svg("langgraph", true),
  LangChain: svg("langchain"),
  LangSmith: svg("langsmith", true),
  "AWS Bedrock": svg("bedrock"),
  Bedrock: svg("bedrock"),
  "Strands Agents": png("strands"),
  OpenAI: svg("openai", true),
  // Data
  PostgreSQL: svg("postgresql"),
  MongoDB: svg("mongodb"),
  Redis: svg("redis"),
  MySQL: svg("mysql", true),
  Supabase: svg("supabase"),
  Pinecone: png("pinecone", true),
  ChromaDB: png("chromadb"),
  // Cloud & DevOps
  AWS: svg("aws", true),
  Docker: svg("docker"),
  Terraform: svg("terraform"),
  Kubernetes: svg("kubernetes"),
  NGINX: svg("nginx"),
  "GitHub Actions": svg("githubactions"),
  Sentry: svg("sentry", true),
  GitHub: svg("github", true),
  // Testing
  Jest: svg("jest"),
  Pytest: svg("pytest"),
  Faker: svg("faker"),
};
