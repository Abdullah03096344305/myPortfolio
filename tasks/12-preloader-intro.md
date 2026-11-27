# Task 12 — Preloader & Intro Choreography

**Owns:** `src/components/layout/Preloader.tsx`; mounts in `layout.tsx` / `page.tsx`.
**Depends on:** `gsap` or `motion`. Hero (task 05) may listen to the `portfolio:intro-done` event — if the hero is not built yet, the event is simply unused.

## Behavior
- Full-screen overlay (`bg-bg`, z-top) shown on first visit only (`sessionStorage` flag `intro-seen`).
- Sequence (~2.2s total, never longer than 3s):
  1. Counter `000 → 100` in mono bottom-right, tied to real readiness (`document.fonts.ready` + window `load`, whichever later, capped at 2.5s).
  2. Center: "ABDULLAH" letters stagger up from a mask, then the subtitle "Software Engineer" fades in.
  3. Exit: overlay splits into two panels sliding up/down (or a curved SVG path morph wipe), revealing the page.
- When done: dispatch `window.dispatchEvent(new Event("portfolio:intro-done"))` and set `document.documentElement.dataset.intro = "done"` so other sections can start entry animations.
- Scroll locked during preloader (stop Lenis if present: `window.__lenis?.stop()` then `.start()`).
- Return visits in the same session / reduced motion: skip entirely and dispatch the event immediately.
- Content must stay server-rendered underneath (preloader is an overlay, not a gate) — good for SEO and LCP.
- `aria-hidden="true"` on the overlay; a visually-hidden "Loading" status for screen readers.

## Acceptance Criteria
- [ ] Never blocks longer than 3s; skipped on repeat visits and reduced motion
- [ ] Smooth 60fps exit; no flash of content before overlay paints (render overlay in initial HTML with inline style)
- [ ] `portfolio:intro-done` fires exactly once per load
