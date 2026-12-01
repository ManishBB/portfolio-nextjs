# Portfolio Build Spec — "DeepEval-style" Next.js Portfolio for Manish Bhamare

> **For Claude Code:** This file is the single source of truth for building Manish's portfolio.
> Read it fully before writing code. Build in the phases at the bottom, and verify each phase in the browser.
> The visual language is *inspired by* deepeval.com (analyzed Dec 2026). Do **not** copy DeepEval/Confident AI
> branding, copy, logos, or their mascot artwork. Reproduce the *system* (layout, tokens, motion), not the brand.

---

## 1. What makes deepeval.com feel the way it does

| Trait | How it's achieved |
|---|---|
| **Engineered, "terminal-native" feel** | Near-black `#121212` canvas, hairline 1px borders `rgba(102,102,102,0.2)`, **zero border-radius** everywhere, monospace code panels with macOS traffic-light dots. |
| **Split-screen sticky hero** | A 40% / 60% grid that is `position: sticky` under the header. The **left pane stays fixed** (headline, CTAs, stats ticker, logo grid). Scrolling the page **drives the right pane's internal scrollTop**, so features scroll by while the hero stays put. |
| **Grid / blueprint lines** | Vertical hairline "rails" (border-left/right on an absolutely positioned overlay) frame the right column; logo wall uses `gap:1px` on a border-colored background to draw a perfect 1px grid. |
| **Quiet typography** | Geist (UI/body/H1), Space Grotesk (H2/H3 section titles), tight negative letter-spacing on headlines, small 13–14px body, light weight (300) descriptions in muted grey. |
| **Alive but calm motion** | Almost everything is **pure CSS keyframes**: infinite marquees, pulsing dots, typing carets, terminal lines fading in, SVG stroke-dash "drawing", bar-chart pulses. All easing ≈ `cubic-bezier(0.2,0.7,0.25,1)` for entrances, `ease-in-out` for loops, `steps()` for pixel/caret effects. |
| **Personality** | A tiny 16×16 **pixel-art mascot** (SVG rects, `shape-rendering: crispEdges`) that walks along the stats banner using `steps()` animations; clicking it triggers jump/shake/dance. Playful headings ("Ah yes, FAQs.", "This is the CTA :)"). |
| **Product demos instead of screenshots** | Each feature section shows a *live-looking* code block, terminal run, trace tree, or animated diagram built in HTML/SVG, not images. |
| **Light + dark** | Dark is the default; a sun/moon toggle in the header switches to a light theme driven by CSS variables. |

---

## 2. Tech stack (what DeepEval uses → what we'll use)

DeepEval runs on **Next.js (App Router, Turbopack)** + **Fumadocs** (docs) + **Tailwind** utilities + **SCSS modules** for the custom home components. Fonts: **Geist** and **Space Grotesk**. No canvas/WebGL on the homepage; animations are CSS.

**Our stack:**

```
next@latest (App Router, TypeScript, Turbopack)
tailwindcss v4            # utilities + @theme tokens
geist                     # Geist Sans + Geist Mono via next/font
next/font/google          # Space Grotesk
next-themes               # dark (default) / light toggle, class strategy
lucide-react              # thin UI icons (nav, buttons, arrows)
simple-icons / @icons-pack/react-simple-icons   # tech-stack logo wall (Node, Python, AWS, etc.)
shiki                     # server-side code highlighting for code panels (theme: "github-dark-default" tuned to tokens)
clsx + tailwind-merge     # className helper `cn()`
motion (optional)         # ONLY if a specific interaction can't be done in CSS (e.g. layout animation). Default = CSS.
@vercel/analytics (optional)
```

Do **not** add heavy libs (GSAP, three.js, Lottie). The look depends on lightweight CSS motion.

---

## 3. Design tokens

Put these in `app/globals.css` as CSS variables and expose them through Tailwind v4 `@theme`.

```css
:root {                       /* LIGHT */
  --bg:            #ffffff;
  --bg-inverse:    #000000;
  --fg:            #171717;
  --fg-muted:      rgba(64, 64, 64, 0.8);
  --card:          #fafafa;
  --muted:         #f2f2f2;
  --popover:       #ffffff;
  --border:        rgba(102, 102, 102, 0.2);
  --accent:        #6965e6;   /* brand violet (logo dot, highlights) */
  --accent-2:      #a78bfa;   /* soft violet for glows / scan lines */
  --ok:            #16a34a;
  --warn:          #d97706;
  --danger:        #e11d48;
  --info:          #0284c7;
  --header-h:      56px;
}
.dark {                       /* DARK (default) */
  --bg:            #121212;
  --bg-inverse:    #ffffff;
  --fg:            #ebebeb;
  --fg-muted:      rgba(199, 199, 199, 0.8);
  --card:          #1a1a1a;
  --muted:         #212121;
  --popover:       #1c1c1c;
  --border:        rgba(102, 102, 102, 0.2);
  --prose:         #d6d6d6;
  --prose-bg:      #1f1f1f;
}
```

**Terminal palette** (code panels): traffic lights `#ff5f57 #febc2e #28c840`; success `#86efac`; warn `#fcd34d`; info `#7dd3fc`; teal `#5eead4`; keyword violet `#a78bfa`.

**Radius:** `0` everywhere (buttons, cards, inputs, code blocks). This is essential to the look.

**Borders:** always `1px solid var(--border)`. Hover = `color-mix(in oklch, var(--fg) 25%, transparent)`.

**Shadows:** none. Depth comes from borders + slightly lighter card backgrounds (`#1a1a1a` on `#121212`) and an occasional top-to-bottom fade gradient `linear-gradient(#1f1f1f, #121212)`.

---

## 4. Typography

| Role | Font | Size | Weight | Tracking | Line-height |
|---|---|---|---|---|---|
| H1 (hero) | Geist | `clamp(31px, 4.2vw, 46px)` | 500 | `-0.03em` | 1.02, `text-wrap: balance` |
| H2 (section) | Space Grotesk | 22.5px (≈1.4rem) | 500 | `-0.01em` | 1.2 |
| H3 (card title) | Space Grotesk | 14–15px | 500 | 0 | 1.3 |
| Body / description | Geist | 14px | 300 | 0 | 1.65, color `--fg-muted`, `text-wrap: pretty` |
| UI / buttons / nav | Geist | 13px | 500 | 0 | — |
| Ticker / labels | Geist | 12px | 400 | `0.02em` | — |
| Code / terminal | Geist Mono → `ui-monospace, SFMono-Regular, Menlo, "JetBrains Mono"` | 12px | 400 | 0 | 1.7 |

Logo wordmark: `Manish Bhamare` (or `manish.`) in Geist 600 with a **violet `.` dot** in `--accent`, echoing "DeepEval.".

---

## 5. Layout system

### 5.1 Header (`SiteHeader`)
- Height 56px, `position: sticky; top: 0`, `background: var(--bg)`, `backdrop-filter: blur(12px)`, bottom border.
- Left: logo cell (fixed 268px wide on ≥768px with left/right hairline borders).
- Center: nav links with tiny lucide icons (Work, Projects, Stack, Writing, Resume) at 13px.
- Right: `Contact` pill-less outline button, `GitHub ★ <live count>` button (fetch from GitHub API at build time / ISR), sun/moon theme toggle.
- Mobile: hamburger → full-width sheet that slides in (`translateX` keyframes, 0.2s).

### 5.2 Sticky split stage (the signature mechanic)

```
┌──────────────────────── header 56px ────────────────────────┐
├──────────── 40% ───────────┬────────────── 60% ─────────────┤  ← .frame: position sticky; top: 56px;
│ LEFT PANE (static)         │ RIGHT PANE (overflow: hidden)   │     height: calc(100dvh - 56px)
│  H1 + description          │  ┌ section ─────────────────┐   │
│  [Primary][Secondary] CTAs │  │ H2 + copy + live demo    │   │  ← scrollTop driven by window scroll
│  "Build with…" dropdown    │  └──────────────────────────┘   │
│  ── stats ticker (marquee) │  ┌ section ─────────────────┐   │
│  ┌──┬──┬──┬──┬──┐ logo grid│  │ ...                      │   │
│  └──┴──┴──┴──┴──┘          │  └──────────────────────────┘   │
└────────────────────────────┴────────────────────────────────┘
.stage { min-height: calc(var(--hero-h) + var(--right-scroll-range)) }  ← page gets tall enough
.stageRightRail: absolute, inset 0 0 0 40%, border-left/right hairlines (pointer-events none)
```

**Implementation (client component `SplitStage`):**

```tsx
"use client";
import { useEffect, useRef } from "react";

export function SplitStage({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current!, pane = paneRef.current!;
    const mq = window.matchMedia("(min-width: 1024px)");

    const measure = () => {
      const range = mq.matches ? pane.scrollHeight - pane.clientHeight : 0;
      stage.style.setProperty("--right-scroll-range", `${Math.max(0, range)}px`);
    };
    const sync = () => {
      if (!mq.matches) return;
      const start = stage.offsetTop;
      pane.scrollTop = Math.min(Math.max(window.scrollY - start, 0), pane.scrollHeight);
    };

    const ro = new ResizeObserver(() => { measure(); sync(); });
    ro.observe(pane); ro.observe(pane.firstElementChild as Element);
    window.addEventListener("scroll", sync, { passive: true });
    mq.addEventListener("change", measure);
    measure(); sync();
    return () => { ro.disconnect(); window.removeEventListener("scroll", sync); mq.removeEventListener("change", measure); };
  }, []);

  return (
    <div ref={stageRef} className="stage">
      <div className="stageRightRail" aria-hidden />
      <div className="frame">
        <div className="leftPane">{left}</div>
        <div ref={paneRef} className="rightPane"><div className="rightPaneContent">{right}</div></div>
      </div>
    </div>
  );
}
```

```css
.stage { --hero-h: calc(100dvh - var(--header-h)); position: relative; min-height: calc(var(--hero-h) + var(--right-scroll-range, 0px)); }
.stageRightRail { position: absolute; inset: 0 0 0 40%; border-inline: 1px solid var(--border); pointer-events: none; }
.frame { position: sticky; top: var(--header-h); height: var(--hero-h); display: grid; grid-template-columns: 40% 60%; overflow: hidden; z-index: 1; }
.leftPane { border-left: 1px solid var(--border); display: flex; align-items: center; }
.rightPane { overflow: hidden; min-width: 0; }
.rightPaneContent { display: flex; flex-direction: column; gap: 1rem; padding: 1rem 2rem; }
@media (max-width: 1023px) {
  .frame { grid-template-columns: 1fr; position: static; height: auto; overflow: visible; }
  .stage { min-height: auto; } .stageRightRail { display: none; } .rightPane { overflow: visible; }
}
```

Each right-pane section: `max-width ~ 46rem`, `padding-block: 6rem`, H2 → 1–2 sentence description → demo component.

Respect `prefers-reduced-motion`: keep the split layout but disable marquees and looping animations.

### 5.3 Below the stage (full width, normal scroll)
FAQ → CTA → contributors/tech marquee → footer. All full-bleed with hairline top borders and the same max-width container.

---

## 6. Component inventory (DeepEval element → portfolio equivalent)

| # | DeepEval element | Portfolio component | Content |
|---|---|---|---|
| 1 | Hero H1 "The LLM Evaluation Framework" | `HeroIntro` | **H1:** "Full Stack & AI Engineer" · **Desc:** "4+ years building scalable web platforms and production GenAI systems — multi-agent apps on AWS Bedrock & LangGraph, backed by Node.js, NestJS, Python and React." |
| 2 | `Get Started ↗ ⌘↵` (inverse) + `Explore Guides` (outline) | `CtaButtons` | Primary: **"Hire me ↗"** with a `⌘ ↵` kbd chip (keyboard shortcut opens mailto). Secondary: **"View resume"** (PDF). |
| 3 | "Build with agents ⌄" row with tiny icons | `AvailabilityChip` | Green pulsing dot + "Immediate joiner · Open to Full Stack / Backend / AI roles ⌄" (dropdown: email, LinkedIn, GitHub, Naukri). |
| 4 | Stats ticker marquee (`• Over 100 million daily evals • …`) | `StatsTicker` | `• 4+ years shipping production systems • 3 production AI agents live for Accor • Up to 70% faster systems • 40–50% faster queries • AWS AI Practitioner · AZ-900` |
| 5 | Pixel mascot walking on the ticker | `PixelMascot` (**original design**) | Make Manish's own 16×16 pixel character (e.g. a tiny robot/terminal head in `--accent`). Walk left↔right on the ticker; click → jump/shake. Do not reuse DeepEval's mascot paths. |
| 6 | 5×4 company logo grid | `LogoWall` | **"Stack I ship with"**: Node.js, NestJS, Python, FastAPI, React, Next.js, TypeScript, LangChain, LangGraph (text mark), AWS, Amazon Bedrock, PostgreSQL, Redis, Kafka, Docker, Terraform, MongoDB, Pinecone, OpenAI, Supabase (simple-icons; monochrome via `currentColor`, opacity .9 → 1 on hover). |
| 7 | "Unit testing for LLMs." + code panel + terminal + `Evaluate` button | `SectionAgents` | **"Agents in production."** Code panel showing a LangGraph agent graph (Python), terminal panel running `deploy accor-agent-store --agents 3/10`, button "Run" that replays a typed terminal output (lines fade in 0.22s each, spinner, ✓ green). |
| 8 | 3-up metric cards with animated glyphs (bars, sun, score pulse) | `CapabilityCards` | **"Built to be trusted."** Cards: *Evals & Guardrails* (bar-pulse glyph), *Multimodal RAG* (scan-line glyph over a doc), *Observability with LangSmith* (score-dot pulse). |
| 9 | SOTA technique cards with SVG node/edge "drawing" (CoT, DAG, QAG) | `ArchitectureCards` | **"Systems I design."** Animated mini-diagrams: *Multi-agent orchestration* (DAG edges drawing), *RAG pipeline* (doc → embed → retrieve pulse traveling), *Microservices + queues* (Celery/Kafka flow pulse), *Payments orchestration (Optty)* (routing fork). |
| 10 | Agent trace tree (`AGENT / RETRIEVER / TOOL / LLM` rows with scores, ms) + Claude Code terminal | `ExperienceTrace` | **"Work, traced."** Render work history as a trace tree: `ITC Infotech → Accor Agent Store [AGENT] / Portal Assistant [RAG] / Email Triage [LLM]`, `TexAu → gen.visalaw.ai [PIPELINE]`, `ZYKRR → CX Analytics [DB]`, `Box Ventures → E-commerce [API]`, each with dates on the right instead of ms and a metric (e.g. "latency −40%"). Footer line: `● Career score 4+ yrs · 4/4 roles shipped  [HIRED]`. |
| 11 | "No dataset? No problem." live generation demo (typing dots, cards appearing) | `ProjectsDemo` | **"Side projects."** FlixTix (event booking: Next.js, NestJS, Kafka, Stripe) and Protox (real-time whiteboard: WebSockets, Redis, Docker/K8s) appearing as cards with `turnAppear` animation. |
| 12 | "Used by agents, loved by vibe-coders" loop diagram (arc flow) | `HowIWork` | Loop: *Plan → Build → Evaluate → Ship* with animated arc stroke + arrowhead pulse (4s linear). |
| 13 | "Any model. Any framework." integrations grid | `StackGrid` | Grouped grid: Languages / Backend / Frontend / AI / Data / Cloud & DevOps / Testing (Jest, Pytest, Faker). |
| 14 | "Built by amazing humans." contributor marquee (80s linear) | `Recognition` | Hackathons & certs marquee: SIH Runner-Up (DRDO), PMC Innovation Hackathon Winner, HackerRank 6★, AWS AI Practitioner, AZ-900. |
| 15 | "Ah yes, FAQs." accordion | `Faq` | Notice period? (Immediate) · Remote? (Yes / relocation) · Strongest stack? · Do you do frontend? · What AI work is in production? |
| 16 | "This is the CTA :)" | `FinalCta` | **"This is the part where you hire me :)"** + email button + LinkedIn + GitHub. |
| 17 | Footer columns | `SiteFooter` | Columns: Work · Projects · Writing · Contact. Bottom: "© 2026 Manish Bhamare. Built with Next.js and too much chai ☕". |

---

## 7. Animation catalogue (implement as CSS keyframes in `app/animations.css`)

| Name | Use | Keyframes | Timing |
|---|---|---|---|
| `marquee` | stats ticker, recognition strip | `0%{transform:translateX(0)} 100%{transform:translateX(-50%)}` (duplicate the track content once) | ticker `30s linear infinite reverse`; strip `80s linear infinite` |
| `line-in` | terminal output lines | `from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:none}` | `0.22s ease-out`, stagger via `animation-delay: calc(var(--i) * 120ms)` |
| `turn-appear` | cards/messages appearing | same as line-in | `0.5s cubic-bezier(.2,.7,.25,1) forwards` |
| `caret-blink` | typing caret | `50%{opacity:0}` | `0.9s steps(2) infinite` |
| `cursor-blink` | terminal block cursor | `0%,50%{opacity:1} 50.01%,100%{opacity:0}` | `1s step-end infinite` |
| `pulse-dot` | "thinking…" dots | `0%,80%,100%{opacity:.25} 40%{opacity:1;transform:translateY(-1px)}` | `1s ease-in-out infinite`, delays 0/.15/.3s |
| `live-dot` | availability dot | `0%,100%{opacity:1} 50%{opacity:.55}` | `1.8s ease-in-out infinite` |
| `spin` | terminal spinner | `to{transform:rotate(360deg)}` | `1s linear infinite` |
| `bar-pulse` | capability glyph bars | `0%,100%{opacity:.4;transform:scaleY(.35)} 50%{opacity:1;transform:scaleY(1)}` | `2.4s ease-in-out infinite`, staggered |
| `source-scan` | RAG doc scan line | `0%{opacity:0;transform:translateY(-20%)} 20%,80%{opacity:1} 100%{opacity:0;transform:translateY(100%)}` with gradient `transparent → color-mix(--accent-2 20%) → transparent` | `3.4s ease-in-out infinite` |
| `flow-pulse` | dot travelling along a connector | `0%{opacity:0;left:0} 15%,85%{opacity:1} 100%{opacity:0;left:100%}` | `2.7s ease-in-out infinite` |
| `edge-draw` | SVG DAG edges | `0%{stroke-dashoffset:10;opacity:.15} 30%,85%{stroke-dashoffset:0;opacity:.7} 100%{opacity:.15}` (set `stroke-dasharray`) | `2.4–2.7s ease-in-out infinite` |
| `node-pulse` | SVG nodes | `0%,100%{opacity:.2;transform:scale(1)} 30%,55%{opacity:1;transform:scale(1.25)}` with `transform-box: fill-box; transform-origin:center` | `2.4s ease-in-out infinite`, staggered per node |
| `arc-flow` | work loop arc | animate `stroke-dashoffset` from 0 → −pathLength | `4s linear infinite` |
| mascot set | pixel mascot | `walk` frames via two `<g>` toggled with `step-end`; `jump`, `shake` (`0.25s step-end 4`), `blink` (`scaleY .5` at 94%) | all `step-end` → crisp pixel motion |
| UI transitions | buttons, links, cards | `color, background-color, border-color 0.16s ease`; transforms `0.2s cubic-bezier(.4,0,.2,1)` | — |
| overlays | menu/dialog | `fade-in`, `dialog-in` (`scale(1.06)→1`, opacity 0→1) | `0.15–0.2s` |

**Trigger strategy:** looping animations run always (paused via `animation-play-state: paused` when off-screen using an `IntersectionObserver` hook `useInView`). One-shot demos (terminal replay, card appear) start when the section enters view or when the user presses the demo button.

---

## 8. Reusable primitives

- `Button` — variants `inverse` (bg `--bg-inverse`, text `--bg`) and `outline` (transparent, hairline border). 13px/500, padding `8px 11px`, radius 0, optional trailing `↗` icon and `<Kbd>` chip.
- `Kbd` — 11px mono, 1px border, `padding: 0 4px`.
- `Panel` — code/terminal window: header bar (traffic lights + filename in 11px mono muted), body `#161616`/`--card`, 1px border.
- `CodeBlock` — server component, Shiki-highlighted, tokens recoloured to the terminal palette.
- `Terminal` — client component that types lines from an array: `{ text, tone: "ok" | "warn" | "muted", delay }`.
- `Badge` — uppercase 10px mono tag with 1px border (`AGENT`, `RAG`, `LLM`, `NEW`, `PASSED`).
- `Card` / `CardGrid` — `gap:1px; background: var(--border)` trick for hairline grids.
- `Marquee` — duplicates children, CSS `marquee` keyframes, pause on hover.
- `SectionHeader` — H2 (Space Grotesk) + muted description.
- `ThemeToggle` — two-segment sun/moon toggle using next-themes.
- `useInView`, `useReducedMotion` hooks.

---

## 9. Project structure

```
portfolio/
├─ app/
│  ├─ layout.tsx            # fonts, ThemeProvider (defaultTheme="dark"), header, footer, metadata/OG
│  ├─ page.tsx              # <SplitStage left={<HeroLeft/>} right={<RightSections/>}/> + below-stage sections
│  ├─ globals.css           # tokens, base, Tailwind @theme
│  ├─ animations.css        # keyframes catalogue (§7)
│  ├─ resume/route.ts       # serves /Manish_Bhamare_Resume.pdf
│  └─ opengraph-image.tsx   # dark OG card in the same style
├─ components/
│  ├─ layout/ SiteHeader.tsx SiteFooter.tsx SplitStage.tsx ThemeToggle.tsx
│  ├─ hero/   HeroIntro.tsx CtaButtons.tsx AvailabilityChip.tsx StatsTicker.tsx LogoWall.tsx PixelMascot.tsx
│  ├─ sections/ SectionAgents.tsx CapabilityCards.tsx ArchitectureCards.tsx ExperienceTrace.tsx
│  │            ProjectsDemo.tsx HowIWork.tsx StackGrid.tsx Recognition.tsx Faq.tsx FinalCta.tsx
│  └─ ui/     Button.tsx Kbd.tsx Panel.tsx CodeBlock.tsx Terminal.tsx Badge.tsx Card.tsx Marquee.tsx SectionHeader.tsx
├─ content/
│  └─ profile.ts            # ALL copy & data (experience, projects, stack, stats, faq) — single source
├─ lib/ cn.ts useInView.ts useReducedMotion.ts github.ts
└─ public/ Manish_Bhamare_Resume.pdf  favicon.svg (pixel mascot head)
```

Keep every piece of copy in `content/profile.ts` so Manish can edit text without touching components.

---

## 10. Content source (from Manish's resume)

- **Name:** Manish Bhamare · Pune, India · mbb7224@gmail.com · manishbb.vercel.app · linkedin.com/in/manishbhamare7224 · github.com/ManishBB
- **Positioning:** Full Stack & AI Engineer, 4+ years. Immediate joiner. Open to Full Stack, Backend, AI / GenAI Engineer roles (remote or relocation).
- **ITC Infotech — Developer (Jun 2026 – ):** 3 of 10 production agents in Accor's AI Agent Store (AWS Bedrock, LangGraph; design → orchestration → evaluation → production) · centralized AI assistant for internal portals (LangGraph, ChromaDB, multimodal RAG) with agentic actions (navigate, raise tickets, org operations) · intelligent email triage (categorize, label, priority, draft replies) · analysis of Optty's payment orchestration platform.
- **TexAu — Software Engineer (Jul 2025 – May 2026):** microservices for AI legal-document automation (NestJS, FastAPI, Celery, Supabase, AWS) · LangChain + Pinecone pipelines (chat, summarization, translation, private GPT) · latency −35–40% · public APIs · Next.js v1→v2 (+25% perf) · Stripe + RBAC · Terraform/Docker/CI/CD/Sentry · $1.6M fundraising phase.
- **ZYKRR Technologies — Software Engineer (Jun 2024 – Jun 2025):** CX platform (NPS/CSAT) · up to 70% perf gains · materialized views −40–50% query time · Call Analytics POC · AWS migration + CI/CD · Salesforce/SFTP integrations · +30% scalability for US revamp.
- **Box Ventures — Full Stack Developer (Oct 2022 – May 2024):** e-commerce +35% transaction speed · CRM real-time tracking −30% latency · CI/CD −45% release cycles, 99.9% uptime.
- **Projects:** FlixTix (event booking — Next.js, NestJS, PostgreSQL, Redis, Kafka, Stripe) · Protox (real-time collaborative whiteboard — WebSockets, Redis, S3, Docker, Kubernetes).
- **Skills:** JS/TS, Python, SQL, Java · React, Next.js, Zustand, Tailwind, ShadCN, MUI · Node.js, NestJS, Express, FastAPI, REST, GraphQL, WebSockets, Celery, Kafka · LangGraph, LangChain, AWS Bedrock, Strands Agents, OpenAI, RAG/Multimodal RAG · LLM evals, guardrails, AI security, LangSmith · PostgreSQL, MongoDB, Redis, MySQL, Supabase, Pinecone, ChromaDB · AWS, Docker, Terraform, CI/CD, NGINX · Jest, Pytest, Faker, Sentry.
- **Certifications:** AWS Certified AI Practitioner (AIF-C01) · Microsoft Azure Fundamentals (AZ-900).
- **Achievements:** Smart India Hackathon National Finals Runner-Up (DRDO) · PMC Innovation Hackathon Winner · HackerRank 6★.
- **Education:** B.E. Computer Science, AISSMS IOIT Pune (GPA 9.1/10) · Diploma in Computer Engineering, Govt. Polytechnic Dhule.

Do **not** publish the phone number on the site.

---

## 11. Quality bar / acceptance criteria

1. Desktop ≥1024px: left pane is sticky; scrolling moves only the right pane until its content ends, then the page continues to FAQ/CTA/footer. No scroll-jank (scroll handler is passive, no layout thrash).
2. <1024px: single column, normal document scroll, ticker + logo grid go full-bleed.
3. Dark default, light theme works for every component (no hard-coded colors outside tokens/terminal palette).
4. Radius 0 everywhere; every border is the hairline token.
5. `prefers-reduced-motion: reduce` disables marquees, loops and mascot walking.
6. Lighthouse: Performance ≥ 95, Accessibility ≥ 95, SEO 100. All animations are `transform`/`opacity`/`stroke-dashoffset` only.
7. Keyboard: `⌘/Ctrl + Enter` triggers the Hire-me action; all interactive elements have focus-visible outlines (`2px solid var(--fg-muted)`, offset 4px).
8. SEO: metadata title "Manish Bhamare — Full Stack & AI Engineer", description with Node.js / Python / GenAI / LangGraph keywords, OG image, JSON-LD `Person` schema with sameAs LinkedIn/GitHub.

---

## 12. Build phases for Claude Code

1. **Scaffold:** `npx create-next-app@latest portfolio --ts --tailwind --app --eslint --turbopack`, install deps from §2, set up fonts, tokens, theme provider, `cn()`.
2. **Primitives:** build everything in §8 and a `/playground` route to eyeball them in dark + light.
3. **Header + SplitStage + HeroLeft** (intro, CTAs, availability chip, ticker, logo wall). Verify the sticky/scroll-sync mechanic first.
4. **Right-pane sections** 7–13 one by one, each with its demo animation.
5. **Below-stage:** Recognition marquee, FAQ, Final CTA, footer.
6. **Pixel mascot** (original art) + interactions.
7. **Polish:** reduced motion, responsive pass, SEO/OG/JSON-LD, Lighthouse, deploy to Vercel.

### Kick-off prompt to paste into Claude Code

> Read `PORTFOLIO_DESIGN_SPEC.md` in this repo. Build my portfolio exactly to that spec with Next.js (App Router, TypeScript), Tailwind v4, Geist + Space Grotesk, next-themes, Shiki, lucide-react and simple-icons. Follow the build phases in §12 in order. After each phase, run the dev server, check the page in a browser at 1440px and 390px widths in both themes, and fix anything that doesn't match §3–§7 before moving on. Keep all copy in `content/profile.ts`. Don't use DeepEval's branding, copy or mascot; design my own pixel mascot.
