# Task 14 — Performance, Accessibility & QA Pass

**Owns:** cross-cutting fixes only (no new features). May edit any file to fix issues found.
**Depends on:** whatever sections exist — audit what is present; skip checks for sections not yet built and note them.

## 1. Performance
- Run `pnpm build` and inspect bundle (`next build` output / `@next/bundle-analyzer` temporarily). Three.js must only be in lazily-loaded chunks, not the initial JS.
- Verify every canvas: `ssr:false` dynamic import, DPR cap, paused off-screen (check with Performance panel: no rAF work while scrolled away), geometry/material disposal.
- Images: `next/image`, correct `sizes`, AVIF/WebP, hero has no image LCP blockers; fonts `display: swap`, subset latin.
- Reduce GSAP ScrollTriggers count; use `will-change` only during animation.
- Targets: Lighthouse desktop Perf ≥ 90, mobile ≥ 80; LCP < 2.5s, CLS < 0.1, INP < 200ms.

## 2. Accessibility (WCAG 2.2 AA)
- Keyboard-only walkthrough: skip link, nav, mobile menu, project modal, flip cards, form — all reachable, visible focus, logical order, no traps (except intentional modal trap).
- Screen reader pass (Orca/NVDA): landmarks, headings outline, rotating role `aria-live` not too chatty, decorative 3D `aria-hidden`.
- Contrast check all text/tokens; `prefers-reduced-motion` emulation in DevTools: no smooth scroll, no 3D motion, no parallax, content fully visible.
- Run `axe` (browser extension or `@axe-core/playwright`) — zero serious/critical issues.

## 3. Cross-browser / device matrix
Chrome, Firefox, Safari (WebKit), Edge; Android Chrome, iOS Safari; widths 360, 390, 768, 1024, 1440, 1920, 2560. Check: no horizontal scroll, 3D fallback on low-end, touch disables tilt/cursor.

## 4. Edge cases
- WebGL disabled (`chrome://flags` or `--disable-webgl`) → posters show.
- JS disabled → all content readable.
- Missing assets (photo, covers) → placeholders, no 404 noise in console.
- Remove/guard the `(dev)/ui` showcase route in production.

## 5. Output
Write `tasks/QA-REPORT.md` with Lighthouse scores (before/after), issues found, fixes applied, and remaining known issues.

## Acceptance Criteria
- [ ] Lighthouse targets met; report written
- [ ] Zero console errors/warnings in production build
- [ ] axe: 0 serious/critical
