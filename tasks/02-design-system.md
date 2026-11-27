# Task 02 — Design System & UI Primitives

**Owns:** `src/app/globals.css` (tokens + utilities), `src/components/ui/*`.
**Depends on:** Next + Tailwind v4. If tokens are missing, add them from `RULES.md §1.4`.

## Goal
A small, polished component kit so every section looks consistent and hover effects are reusable.

## Global styles (`globals.css`)
- `@theme` tokens (RULES §1.4) + `--ease-out-expo: cubic-bezier(0.16,1,0.3,1)`.
- Utilities: `.text-gradient` (signature gradient, `bg-clip-text`), `.glass` (surface/60 + `backdrop-blur-xl` + border), `.grain` (fixed SVG-noise overlay, `opacity: .04`, `pointer-events:none`), `.glow` (accent box-shadow), `.hairline` (1px border-border).
- Ambient background: two blurred radial blobs (violet, cyan) fixed behind content, very low opacity.

## Components (`src/components/ui/`)
| Component | Props | Behavior |
|---|---|---|
| `Button` | `variant: "primary"\|"ghost"\|"outline"`, `size`, `href?`, `icon?`, `asChild`-like `href` → `<a>` | Primary = gradient bg; hover: shine sweep (pseudo-element translateX), lift 2px, glow. Focus ring. |
| `MagneticWrap` | `strength=0.35`, children | Client. Follows pointer within bounds using `motion` springs; resets on leave; no-op on touch / reduced motion. |
| `TiltCard` | `max=10`, `glare=true`, `className` | Client. 3D rotateX/Y with `perspective: 1000px` from pointer pos; radial **spotlight** following cursor via CSS vars `--mx/--my`; glare layer. No-op on touch / reduced motion. |
| `SectionHeading` | `index`, `eyebrow`, `title`, `subtitle?`, `id` | Mono `01 /` index + eyebrow in accent, big display title (heading id = `<section-id>-heading`). Words reveal upward on scroll (motion `whileInView`, once). |
| `Tag` | `children`, `icon?` | Mono pill; hover border → accent. |
| `GradientBorderCard` | children | Animated conic-gradient border (CSS `@property --angle` rotation). |
| `Reveal` | `delay?`, `y=24`, `as?` | `motion` fade+rise on view, once; instant under reduced motion. |
| `Counter` | `value`, `suffix`, `duration` | Counts up when in view (`useInView` + `animate`). Uses `tabular-nums`. |
| `Marquee` | `items`, `speed`, `reverse?` | CSS keyframe infinite scroll, pauses on hover, edge fade mask. |
| `SplitText` | `text`, `as`, `stagger` | Splits into words/chars with `aria-label` on parent and `aria-hidden` spans. |

## Showcase
Add a temporary route `src/app/(dev)/ui/page.tsx` rendering every primitive (delete in task 14 or keep behind `notFound()` in prod).

## Acceptance Criteria
- [ ] All primitives typed, documented with a JSDoc line, and render in the showcase
- [ ] Hover effects visibly lift/glow; disabled on touch and reduced motion
- [ ] Contrast of `muted` on `bg` ≥ 4.5:1
- [ ] No layout shift from hover effects (transforms only)
