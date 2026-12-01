/**
 * Every piece of copy and data on the site lives here.
 * Edit this file to change text — no component changes needed.
 * Do NOT add the phone number (see PORTFOLIO_DESIGN_SPEC.md §10).
 */

export const site = {
  url: "https://manishbb.vercel.app",
  title: "Manish Bhamare — Full Stack & AI Engineer",
  description:
    "Manish Bhamare is a Full Stack & AI Engineer in Pune, India, building scalable web platforms and production GenAI systems — multi-agent apps on AWS Bedrock & LangGraph, RAG pipelines, Node.js, NestJS, Python, FastAPI and React. Open to freelance projects and collaborations.",
  keywords: [
    "Manish Bhamare",
    "Full Stack Engineer",
    "AI Engineer",
    "GenAI Engineer",
    "Node.js",
    "NestJS",
    "Python",
    "FastAPI",
    "LangGraph",
    "LangChain",
    "AWS Bedrock",
    "RAG",
    "React",
    "Next.js",
    "Pune",
    "Freelance developer",
  ],
};

export const person = {
  name: "Manish Bhamare",
  shortName: "manish",
  role: "Full Stack & AI Engineer",
  location: "Pune, India",
  email: "mbb7224@gmail.com",
  resumePath: "/Manish_Bhamare_Resume.pdf",
  links: {
    website: "https://manishbb.vercel.app",
    linkedin: "https://www.linkedin.com/in/manishbhamare7224",
    github: "https://github.com/ManishBB",
    githubUser: "ManishBB",
    /** Paste your Naukri profile URL here to show it in the availability dropdown. */
    naukri: "",
    /** Where the "Writing" nav item points. */
    writing: "https://www.linkedin.com/in/manishbhamare7224/recent-activity/all/",
  },
};

export const nav = [
  { label: "Work", href: "#work", icon: "briefcase" },
  { label: "Projects", href: "#projects", icon: "folder" },
  { label: "Stack", href: "#stack", icon: "layers" },
  { label: "Writing", href: person.links.writing, icon: "pen", external: true },
  { label: "Resume", href: "/resume", icon: "file", external: true },
] as const;

/* ───────────────────────── Hero (left pane) ───────────────────────── */

export const hero = {
  eyebrowName: "Manish Bhamare",
  eyebrow: "Full Stack & AI Engineer · Pune, India",
  h1: "I build web platforms and AI agents that ship.",
  description:
    "4+ years turning ideas into production systems — multi-agent apps on AWS Bedrock & LangGraph, backed by Node.js, NestJS, Python and React. I work with product teams and take on freelance projects.",
  primaryCta: "Get in touch",
  secondaryCta: "View resume",
  availability: "Open to freelance projects, collaborations & full-time roles",
  contactSubject: "Hello from your portfolio",
};

export const stats = [
  "4+ years building production systems",
  "Multi-agent systems live on AWS Bedrock",
  "Up to 70% faster systems",
  "40–50% faster queries",
  "AWS AI Practitioner · AZ-900",
  "Freelance & full-time",
];

/** 20 entries → 5×4 grid. Names must match keys in lib/techIcons.ts. */
export const logoWall = [
  "Node.js",
  "NestJS",
  "Python",
  "FastAPI",
  "React",
  "Next.js",
  "TypeScript",
  "LangChain",
  "LangGraph",
  "AWS",
  "Bedrock",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Docker",
  "Terraform",
  "MongoDB",
  "Pinecone",
  "OpenAI",
  "Supabase",
];
/* ───────────────────────── Right-pane sections ───────────────────────── */

export const agentsSection = {
  id: "agents",
  title: "Agents in production.",
  description:
    "I design, orchestrate, evaluate and ship multi-agent systems on AWS Bedrock and LangGraph — from the first graph sketch to real production traffic.",
  filename: "agent_graph.py",
  code: `from langgraph.graph import StateGraph, END
from agents import planner, retriever, actor, judge

graph = StateGraph(AgentState)

graph.add_node("plan", planner)        # Bedrock · Claude
graph.add_node("retrieve", retriever)  # multimodal RAG
graph.add_node("act", actor)           # tools: tickets, nav, org ops
graph.add_node("evaluate", judge)      # guardrails + LLM-as-judge

graph.set_entry_point("plan")
graph.add_edge("plan", "retrieve")
graph.add_edge("retrieve", "act")
graph.add_conditional_edges(
    "act", needs_review, {"retry": "plan", "ok": "evaluate"}
)
graph.add_edge("evaluate", END)

agent = graph.compile(checkpointer=memory)`,
  terminalTitle: "zsh — deploy",
  command: "deploy agent-platform --env prod",
  runLabel: "Run",
  lines: [
    { text: "→ resolving graph: plan → retrieve → act → evaluate", tone: "muted", delay: 380 },
    { text: "→ bedrock: model access verified (us-east-1)", tone: "muted", delay: 420 },
    { text: "→ running eval suite · 214 cases", tone: "info", delay: 650 },
    { text: "  ✓ faithfulness 0.94   ✓ answer relevancy 0.91", tone: "ok", delay: 520 },
    { text: "  ! 2 cases flagged by guardrails → routed to review", tone: "warn", delay: 480 },
    { text: "→ assistant             [RAG]    healthy", tone: "default", delay: 360 },
    { text: "→ triage                [LLM]    healthy", tone: "default", delay: 300 },
    { text: "→ orchestrator          [AGENT]  healthy", tone: "default", delay: 300 },
    { text: "✓ 3 agents live in production", tone: "ok", delay: 600 },
  ],
} as const;

export const capabilitiesSection = {
  id: "trust",
  title: "Built to be trusted.",
  description:
    "Shipping an agent is the easy part. Keeping it accurate, safe and observable is the job.",
  cards: [
    {
      glyph: "bars",
      title: "Evals & Guardrails",
      body: "LLM-as-judge suites, regression datasets and guardrails on every release, so quality is a number — not a vibe.",
      meta: "PASSED",
    },
    {
      glyph: "scan",
      title: "Multimodal RAG",
      body: "Text, tables and screenshots indexed in ChromaDB and Pinecone; retrieval tuned on real enterprise and legal documents.",
      meta: "RAG",
    },
    {
      glyph: "score",
      title: "Observability with LangSmith",
      body: "Traces, latencies and scores per node. When an agent misbehaves I can see exactly which step and why.",
      meta: "0.94",
    },
  ],
} as const;

export const architectureSection = {
  id: "systems",
  title: "Systems I design.",
  description:
    "The shapes I reach for most — drawn small. Bring me one of these and we'll get along fine.",
  cards: [
    {
      diagram: "dag",
      title: "Multi-agent orchestration",
      body: "Supervisor graphs in LangGraph with typed state, retries and human-in-the-loop branches.",
    },
    {
      diagram: "rag",
      title: "RAG pipeline",
      body: "Ingest → embed → retrieve → generate, with chunking and re-ranking tuned per corpus.",
    },
    {
      diagram: "queue",
      title: "Microservices + queues",
      body: "NestJS and FastAPI services coordinating through Celery and Kafka for heavy document workloads.",
    },
    {
      diagram: "fork",
      title: "Payments orchestration",
      body: "Routing layers that fork each payment to the best provider by region, cost and health — plus Stripe billing and RBAC.",
    },
  ],
} as const;

export type OrgTag = "GenAI" | "AI SaaS" | "SaaS" | "E-commerce";

export const experienceSection = {
  id: "work",
  title: "Where I've worked.",
  description:
    "Four teams, four very different problems — rendered the way I debug agents: as a trace. Open an organisation to see what I worked on.",
  companies: [
    {
      company: "ITC Infotech",
      role: "Developer",
      dates: "Jun 2026 – now",
      tag: "GenAI",
      metric: "agents · RAG",
      highlights: [
        "Design, orchestrate, evaluate and ship production AI agents on AWS Bedrock and LangGraph.",
        "Built a centralised AI assistant for internal portals with LangGraph, ChromaDB and multimodal RAG, including agentic actions like navigation, ticketing and org operations.",
        "Built an intelligent email-triage system that categorises, labels, prioritises and drafts replies.",
        "Analysed the architecture of a payment-orchestration platform.",
      ],
    },
    {
      company: "TexAu",
      role: "Software Engineer",
      dates: "Jul 2025 – May 2026",
      tag: "AI SaaS",
      metric: "latency −40%",
      highlights: [
        "Architected microservices for AI-driven legal-document automation with NestJS, FastAPI, Celery, Supabase and AWS.",
        "Built LangChain + Pinecone pipelines for chat, summarisation, translation and private GPT.",
        "Cut document-processing latency 35–40% through Celery orchestration, Redis caching and API refactors.",
        "Shipped public APIs, a Next.js v1 → v2 revamp (+25% performance), Stripe billing and RBAC.",
        "Ran infrastructure with Terraform, Docker, CI/CD and Sentry through a $1.6M fundraising phase.",
      ],
    },
    {
      company: "ZYKRR Technologies",
      role: "Software Engineer",
      dates: "Jun 2024 – Jun 2025",
      tag: "SaaS",
      metric: "perf +70%",
      highlights: [
        "Built a customer-experience platform on NPS and CSAT frameworks with real-time analytics.",
        "Improved production performance by up to 70%; a materialized-view strategy cut query time 40–50%.",
        "Led a Call Analytics proof of concept and an AWS migration with automated CI/CD.",
        "Delivered Salesforce, SFTP and rule-engine integrations, and +30% scalability for the US revamp.",
      ],
    },
    {
      company: "Box Ventures",
      role: "Full Stack Developer",
      dates: "Oct 2022 – May 2024",
      tag: "E-commerce",
      metric: "releases −45%",
      highlights: [
        "Optimised an e-commerce platform for 35% faster transaction processing.",
        "Built a CRM with real-time order tracking, cutting data-retrieval latency by 30%.",
        "Automated CI/CD, reducing release cycles 45% while keeping 99.9% uptime.",
      ],
    },
  ] as { company: string; role: string; dates: string; tag: OrgTag; metric: string; highlights: string[] }[],
  footer: {
    label: "Status",
    value: "4+ yrs · 4 teams · freelance & full-time",
    badge: "OPEN",
  },
};

export const projectsSection = {
  id: "projects",
  title: "Side projects.",
  description: "Things I build when nobody's paying me to — usually to learn a system end to end.",
  prompt: "show me what you build on weekends",
  projects: [
    {
      name: "FlixTix",
      tagline: "Event booking platform",
      body: "Movies, concerts and events with real-time seat availability, search and filtering. Kafka absorbs booking spikes; Stripe handles checkout.",
      stack: ["Next.js", "NestJS", "PostgreSQL", "Redis", "Kafka", "Stripe"],
      href: "https://github.com/ManishBB",
    },
    {
      name: "Protox",
      tagline: "Real-time collaborative whiteboard",
      body: "Multiplayer canvas with presence and live cursors over WebSockets, Redis pub/sub fan-out and S3 snapshots, deployed on Docker + Kubernetes.",
      stack: ["WebSockets", "Redis", "S3", "Docker", "Kubernetes"],
      href: "https://github.com/ManishBB",
    },
  ],
} as const;

export const howIWorkSection = {
  id: "process",
  title: "How I work.",
  description:
    "A tight loop, run as many times as it takes. Evaluation sits inside the loop — not after it.",
  steps: [
    { name: "Plan", body: "Pin down the outcome, the constraints and how we'll measure it." },
    { name: "Build", body: "Smallest useful slice first, typed end to end, behind a flag." },
    { name: "Evaluate", body: "Tests, evals and traces against real data before anyone else sees it." },
    { name: "Ship", body: "CI/CD, observability and a rollback plan. Then back to Plan." },
  ],
} as const;

export const stackSection = {
  id: "stack",
  title: "Any layer. Any stack.",
  description: "What I reach for, grouped the way I think about a system.",
  groups: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"] },
    {
      label: "Backend",
      items: ["Node.js", "NestJS", "Express", "FastAPI", "REST", "GraphQL", "WebSockets", "Celery", "Kafka"],
    },
    { label: "Frontend", items: ["React", "Next.js", "Zustand", "Tailwind", "shadcn/ui", "MUI"] },
    {
      label: "AI",
      items: ["LangGraph", "LangChain", "AWS Bedrock", "Strands Agents", "OpenAI", "RAG", "Multimodal RAG", "LLM evals", "Guardrails", "LangSmith"],
    },
    { label: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Supabase", "Pinecone", "ChromaDB"] },
    { label: "Cloud & DevOps", items: ["AWS", "Docker", "Terraform", "CI/CD", "NGINX", "Sentry"] },
    { label: "Testing", items: ["Jest", "Pytest", "Faker"] },
  ],
} as const;

/* ───────────────────────── Below the stage ───────────────────────── */

export const recognition = {
  title: "Recognised along the way.",
  items: [
    "Smart India Hackathon · National Finals Runner-Up (DRDO)",
    "PMC Innovation Hackathon · Winner",
    "HackerRank · 6★ problem solver",
    "AWS Certified AI Practitioner (AIF-C01)",
    "Microsoft Azure Fundamentals (AZ-900)",
    "B.E. Computer Science · AISSMS IOIT · GPA 9.1/10",
  ],
};

export const faq = {
  title: "Ah yes, FAQs.",
  description: "The things people usually ask before we work together.",
  items: [
    {
      q: "Do you take freelance projects?",
      a: "Yes — MVPs, AI features and agents, backend and performance work, or a second pair of hands on an existing codebase. Tell me what you're building and I'll reply within a day.",
    },
    {
      q: "Where are you based? Do you work remotely?",
      a: "I'm in Pune, India, and work remotely with teams across time zones. I'm also open to full-time roles, remote or with relocation.",
    },
    {
      q: "What's your strongest stack?",
      a: "TypeScript on Node.js/NestJS and Python on FastAPI for services, PostgreSQL and Redis for data, and LangGraph + AWS Bedrock for agents. I'm most useful where those meet.",
    },
    {
      q: "Do you do frontend too?",
      a: "Yes. I've shipped React and Next.js apps end to end — including a v1 → v2 rewrite that made the product 25% faster — with Zustand, Tailwind and shadcn/ui.",
    },
    {
      q: "What AI work have you shipped?",
      a: "Production agents on AWS Bedrock and LangGraph, a multimodal-RAG assistant for internal portals, an email-triage system, and LangChain + Pinecone pipelines for document chat, summarisation and translation.",
    },
  ],
};

export const finalCta = {
  title: "This is the part where we build something :)",
  description:
    "A project, a role, an idea or just a question — freelance or full-time, my inbox is open. I reply to every email within a day.",
  primary: "Say hello",
};

export const footer = {
  columns: [
    {
      title: "Work",
      links: [
        { label: "Experience", href: "#work" },
        { label: "Agents", href: "#agents" },
        { label: "Systems", href: "#systems" },
      ],
    },
    {
      title: "Projects",
      links: [
        { label: "FlixTix", href: "#projects" },
        { label: "Protox", href: "#projects" },
        { label: "GitHub", href: person.links.github },
      ],
    },
    {
      title: "Writing",
      links: [
        { label: "LinkedIn posts", href: person.links.writing },
        { label: "Resume", href: "/resume" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Email", href: `mailto:${person.email}` },
        { label: "LinkedIn", href: person.links.linkedin },
        { label: "GitHub", href: person.links.github },
      ],
    },
  ],
  copyright: "© 2026 Manish Bhamare. Built with Next.js and too much chai ☕",
};
