# Manish Bhamare — Portfolio

Next.js 16 (App Router, Cache Components) · Tailwind v4 · Geist + Space Grotesk · next-themes · Shiki · lucide-react · simple-icons.
Built to `PORTFOLIO_DESIGN_SPEC.md` (the source of truth for layout, tokens and motion).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

- **Edit copy:** everything lives in `content/profile.ts`.
- **Resume:** replace `public/Manish_Bhamare_Resume.pdf` (served at `/resume`).
- **Primitives gallery:** `/playground` (not indexed).
- **GitHub stars:** fetched hourly; set `GITHUB_TOKEN` to avoid API rate limits.
- **Analytics:** `@vercel/analytics` renders only on Vercel.

Layout: `components/layout/SplitStage.tsx` implements the sticky 40/60 split where window scroll drives the right pane.
Animations: CSS keyframes in `app/animations.css`; loops pause off-screen and respect `prefers-reduced-motion`.
