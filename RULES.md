# Project Rules — Abdullah Portfolio

These rules apply to **every** task in `tasks/`. Read this file first, every time.

---

## 1. Shared Contracts (every task relies on these — never change them silently)

### 1.1 Folder structure
```
src/
  app/            layout.tsx, page.tsx, globals.css, actions/, opengraph-image.tsx, sitemap.ts, robots.ts
  components/
    layout/       Navbar.tsx, Footer.tsx, Preloader.tsx
    sections/     HeroSection.tsx, AboutSection.tsx, ExperienceSection.tsx, ProjectsSection.tsx,
                  SkillsSection.tsx, EducationSection.tsx, ContactSection.tsx
    three/        3D scenes only (client components, loaded via next/dynamic ssr:false)
    ui/           Reusable primitives (Button, SectionHeading, Tag, Card, MagneticWrap, TiltCard…)
    effects/      SmoothScroll.tsx, CustomCursor.tsx, ScrollProgress.tsx
  data/           types.ts, profile.ts   ← ALL content lives here
  hooks/          useIsTouch.ts, useReducedMotionPref.ts, useInView helpers
  lib/            utils.ts (cn), gsap.ts (plugin registration)
public/ images/ projects/ resume/ logos/
```

### 1.2 Section components
- File: `src/components/sections/<Name>Section.tsx`, **named export** `<Name>Section`, **no props**.
- Root element: `<section id="<id>" aria-labelledby="<id>-heading" className="section">`.
- IDs: `hero`, `about`, `experience`, `projects`, `skills`, `education`, `contact`.
- Content comes only from `import { profile } from "@/data/profile"`.

### 1.3 Data
- Types in `src/data/types.ts`, data in `src/data/profile.ts` (`export const profile: Profile`). Shape is defined in `tasks/01-content-data.md`.
- **Standalone guard:** if a task needs `profile` and the file does not exist, create the minimal stub defined in task 01 rather than inventing a new shape.

### 1.4 Design tokens (Tailwind v4 `@theme` in `globals.css`)
| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#07070B` | page background |
| `--color-surface` | `#0F0F17` | cards |
| `--color-elevated` | `#161622` | hover / modals |
| `--color-border` | `rgba(255,255,255,0.08)` | hairlines |
| `--color-text` | `#EDEDF2` | primary text |
| `--color-muted` | `#9A9AB0` | secondary text |
| `--color-accent` | `#7C5CFF` | violet — primary accent |
| `--color-accent-2` | `#22D3EE` | cyan — secondary accent |
| `--color-accent-3` | `#F472B6` | pink — sparing highlights |
| `--font-display` | Space Grotesk | headings |
| `--font-sans` | Inter | body |
| `--font-mono` | JetBrains Mono | labels, code, numbers |

Signature gradient: `linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)`.
**Standalone guard:** if tokens are missing, add them to `globals.css` exactly as above.

### 1.5 Utilities
- `cn()` in `src/lib/utils.ts` (clsx + tailwind-merge).
- GSAP plugins registered once in `src/lib/gsap.ts`; import `gsap`/`ScrollTrigger` from there.
- Path alias `@/*` → `src/*`.

## 2. Code Rules

1. TypeScript strict; no `any`. Server Components by default; add `"use client"` only where needed (animation, 3D, state).
2. Every 3D canvas: `next/dynamic(..., { ssr: false })`, `dpr={[1, 1.75]}`, `frameloop` paused when off-screen (`IntersectionObserver` or drei `<PerformanceMonitor>`), dispose on unmount, a static fallback for no-WebGL / reduced motion.
3. GSAP inside `useGSAP()` with a `scope` ref — always clean up. Never animate layout properties (`top/left/width/height`); use `transform`/`opacity`.
4. Respect `prefers-reduced-motion`: no smooth scroll, no parallax, no auto-rotating 3D, reveals become instant fades.
5. Touch devices (`(pointer: coarse)`): disable custom cursor, magnetic and tilt effects.
6. Images via `next/image` with `sizes`; WebP/AVIF; explicit dimensions (no CLS).
7. No hard-coded copy in components — put it in `profile.ts`.
8. Accessibility: one `<h1>` (in Hero), sequential headings, `aria-label` on icon-only buttons, focus-visible rings (`outline-accent`), modals trap focus + close on `Esc`.
9. No new dependencies beyond `REQUIREMENTS.md §3` without noting why in the task's "Notes" section.
10. Never use `export const runtime = 'edge'`.

## 3. Design Rules

- Dark, premium, "engineered" look: near-black bg, subtle grain/noise, violet→cyan glow accents, generous whitespace.
- Type scale: hero name `clamp(3.5rem, 11vw, 10rem)`; section titles `clamp(2.25rem, 5vw, 4rem)`; body 16–18px, line-height 1.6.
- Section rhythm: `py-28 md:py-36`, max content width `1200px`, horizontal padding `px-6 md:px-10`.
- Every section heading uses `<SectionHeading index="02" eyebrow="Experience" title="…" />` (mono index + eyebrow).
- Motion personality: confident and smooth — `power3.out` / spring `{ stiffness: 260, damping: 24 }`, durations 0.5–1.0s, stagger 0.06–0.1s. Nothing bounces cartoonishly.
- Hover effects must be meaningful: lift + glow + reveal of extra info. Never only a color change.
- Max **two** WebGL canvases on the page (Hero + Skills). Everything else is CSS/DOM.

## 4. Workflow Rules

- Each task file is **independent**: it lists what it owns, what it touches, and how to stub anything missing. Do only that task's scope.
- Before starting: read `RULES.md`, `REQUIREMENTS.md`, then the task file. Check what already exists.
- After finishing: run `pnpm lint && pnpm build`, verify acceptance criteria, tick the checkbox in `tasks/README.md`.
- Use the installed skills in `.claude/skills/` (`react-three-fiber`, `threejs-webgl`, `gsap-scrolltrigger`, `motion-framer`, `lightweight-3d-effects`, `modern-web-design`, `web3d-integration-patterns`) for patterns.
- Never commit `.env*` files.
