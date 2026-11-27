# Task 04 — Smooth Scroll & Custom Cursor

**Owns:** `src/components/effects/SmoothScroll.tsx`, `src/components/effects/CustomCursor.tsx`; mounts both in `layout.tsx`.
**Depends on:** `lenis`, `gsap` installed (install if missing). Hooks `useIsTouch`/`useReducedMotionPref` — create inline if `src/hooks` is missing (see task 00 step 6).

## SmoothScroll
- Client provider wrapping `children`. Creates `new Lenis({ lerp: 0.1, smoothWheel: true })`.
- Sync with GSAP: `lenis.on("scroll", ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t * 1000))`; `gsap.ticker.lagSmoothing(0)`.
- Expose instance as `window.__lenis` (typed via `declare global`) and through a `useLenis()` context hook.
- Anchor links `a[href^="#"]` intercepted → `lenis.scrollTo(hash, { offset: -80 })`.
- Disabled entirely under reduced motion or when a modal sets `data-lenis-prevent` / calls `lenis.stop()`.
- Destroy on unmount; remove ticker callback.

## CustomCursor
- Two layers: 8px solid dot (follows instantly) + 40px ring (follows with spring lag), `mix-blend-mode: difference`.
- States driven by `data-cursor` attributes on hovered elements:
  - `data-cursor="link"` → ring scales 1.6, dot hides
  - `data-cursor="view"` → ring grows to 90px with text "View" (project cards)
  - `data-cursor="drag"` → "Drag" (skills sphere)
  - `data-cursor="text"` → thin I-beam bar
- Hides when pointer leaves window; click → quick scale pulse.
- Use `motion` `useMotionValue` + `useSpring` (no React re-render per mousemove).
- Not rendered on touch devices or reduced motion; native cursor restored. Never hides the native cursor on form inputs.

## Acceptance Criteria
- [ ] Scrolling feels smooth at 60fps; ScrollTrigger animations stay in sync
- [ ] Cursor states work on elements carrying `data-cursor`
- [ ] Touch + reduced motion: native scroll and cursor, no errors
- [ ] No memory leaks after hot reload (single Lenis instance)
