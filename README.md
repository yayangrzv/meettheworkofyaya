# Yayang Rahmadina — Portfolio

Personal UI/UX portfolio. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion, built as a fully static export for Cloudflare Pages.

## Stack

- **Next.js 16**, App Router, TypeScript
- **Tailwind CSS v4** for styling, with the design's raw tokens (oklch colors, glass blur, gradients) as CSS custom properties in [app/globals.css](app/globals.css)
- **Framer Motion** for the hero parallax/entrance and work-card hover motion
- **next/font/google**: Schibsted Grotesk (400/500/700) as the primary typeface, Caveat (500/600) as a sparingly-used handwritten accent
- Content lives in [lib/data.ts](lib/data.ts) — no CMS, fully typed, both languages inline
- `lib/lang-context.tsx` / `lib/theme-context.tsx` — client-side EN/ID and light/dark state, persisted to `localStorage`

## Getting started

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build
```

Outputs a fully static site to `out/` (`next.config.ts` sets `output: "export"`). Every piece of interactivity here — language, theme, hover, scroll — is client-side, so no server runtime is needed. Deploy `out/` directly to Cloudflare Pages (build command `npm run build`, output directory `out`).

## Structure

- `app/page.tsx` — the one-page home (Hero → Stats → Works → About → Explorations → Writing → Contact)
- `app/work/[slug]/page.tsx` — a statically generated case-study route per project (`generateStaticParams`, per-project `<title>`/description)
- `components/` — one component per section, plus shared primitives (`Placeholder`, `Eyebrow`, `SectionHeader`, `CaseStudySection`)
- `lib/data.ts` — all copy, both languages, typed via `lib/types.ts`

## Known placeholders to swap in

- `public/resume.pdf` is a stub — replace with the real CV.
- Work-grid thumbnails, case-study hero images, sketch thumbnails, and before/after pairs are intentionally rendered as the labeled diagonal-stripe placeholder pattern (matches the "still building" tone of the copy) — swap `Placeholder` usages for real images as they become available.
- `lib/data.ts` has a commented note for a possible 6th project (AHU Online) — content wasn't provided, so it's left out for now.
