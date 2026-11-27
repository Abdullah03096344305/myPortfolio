# Task 00 — Project Setup & Foundation

**Owns:** `package.json`, configs, `src/app/layout.tsx`, `src/app/page.tsx` (skeleton), `src/app/globals.css` (base), `src/lib/*`, `src/hooks/*`, folder structure.
**Depends on:** nothing. Run first if the repo is empty; safe to re-run (skip steps already done).

## Goal
A clean Next.js 16 + TS + Tailwind v4 project with every dependency, the folder contract from `RULES.md §1.1`, shared utilities and hooks, and a page skeleton that renders all sections as placeholders.

## Steps
1. Scaffold (non-interactive) in the repo root, keeping existing `.claude/`, `tasks/`, `RULES.md`, `REQUIREMENTS.md`:
   ```bash
   pnpm create next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --turbopack --yes
   ```
   (If the dir is non-empty and the CLI refuses, scaffold into `/tmp/scaffold` and copy files over.)
2. Install:
   ```bash
   pnpm add three @react-three/fiber @react-three/drei @react-three/postprocessing gsap @gsap/react motion lenis lucide-react react-icons clsx tailwind-merge resend zod
   pnpm add -D @types/three prettier prettier-plugin-tailwindcss
   ```
3. Create folders from `RULES.md §1.1` (add `.gitkeep` where empty): `public/images`, `public/projects`, `public/resume`, `public/logos`.
4. `src/lib/utils.ts` — `cn(...inputs)` using clsx + tailwind-merge.
5. `src/lib/gsap.ts` — `"use client"`; register `ScrollTrigger` and `useGSAP` once; export `gsap, ScrollTrigger, useGSAP`.
6. Hooks (`"use client"`):
   - `useIsTouch()` → `matchMedia("(pointer: coarse)")`, SSR-safe (default `false`), reacts to changes.
   - `useReducedMotionPref()` → `matchMedia("(prefers-reduced-motion: reduce)")`, SSR-safe.
   - `useWebGLSupport()` → tries `canvas.getContext("webgl2") || getContext("webgl")`.
   - `useInViewport(ref, rootMargin?)` → boolean via IntersectionObserver.
7. `globals.css`: `@import "tailwindcss";` + the `@theme` tokens from `RULES.md §1.4`, `html { color-scheme: dark; background: var(--color-bg) }`, `::selection` in accent, `.section` utility (`relative mx-auto max-w-[1200px] px-6 md:px-10 py-28 md:py-36`), focus-visible ring, and a reduced-motion block that sets `scroll-behavior: auto` and kills CSS animation durations.
8. `layout.tsx`: load Space Grotesk, Inter, JetBrains Mono via `next/font/google` as CSS variables mapped to the font tokens; `<html lang="en">`; basic `metadata` (title "Abdullah — Software Engineer"); body classes `bg-bg text-text font-sans antialiased`.
9. `page.tsx`: render `<main>` with 7 placeholder `<section>`s using the IDs from `RULES.md §1.2` (each with an `<h2>`), so later tasks can replace them one by one. Hero placeholder holds the only `<h1>`.
10. `.prettierrc` with tailwind plugin; scripts `dev`, `build`, `start`, `lint`, `format`.
11. `next.config.ts`: `images.formats = ["image/avif","image/webp"]`, `transpilePackages: ["three"]`.
12. `.gitignore` includes `.env*` (except `.env.example`); create `.env.example` with `RESEND_API_KEY=` and `CONTACT_TO_EMAIL=`.
13. Create `tasks/README.md` checklist if missing (it should already exist).

## Acceptance Criteria
- [ ] `pnpm dev` shows a dark page with 7 placeholder sections reachable by `#id`
- [ ] `pnpm lint && pnpm build` pass
- [ ] Fonts load with no layout shift; tokens usable as `bg-bg`, `text-accent`, `font-display`, etc.
- [ ] All hooks are SSR-safe (no `window` access during render)

## Out of scope
Real content, styling of sections, 3D.
