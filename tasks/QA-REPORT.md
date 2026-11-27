# QA Report — Task 14 (partial)

Date: 2026-11-27 · Build: Next.js 16.4.6 (Turbopack), `pnpm lint` ✓ 0 problems, `pnpm build` ✓ (all routes static).

Checks were run with headless Chrome over the DevTools protocol against `next start` (no GPU → SwiftShader).
**Lighthouse and axe have not been run yet** — they need a real browser on the deployed URL (see "Still to do").

## Results

| Check | Result |
|---|---|
| three.js in initial JS | ✓ Only in the lazily loaded canvas chunk |
| Initial JS (gzip) | 361 KB → zod moved out of the initial bundle (was +85 KB gz), loaded on first form submit |
| Single `<h1>` | ✓ 1 |
| Horizontal overflow @ 360 px & 1440 px | ✓ none |
| Reduced motion | ✓ intro skipped, `portfolio:intro-done` fires once, Lenis off |
| Repeat visit (same session) | ✓ overlay `display:none` before first paint, event fires once |
| JS disabled | ✓ overlay hidden via `<noscript>` style; content server-rendered |
| Contact form | ✓ client + server validation, inline errors, first invalid field focused, `aria-invalid`/`aria-describedby`, status `aria-live` |
| Contact without `RESEND_API_KEY` | ✓ falls back to a prefilled `mailto:` |
| Copy email | ✓ copies + announced via `role="status"` |
| `/ui` dev showcase in production | ✓ 404 (and disallowed in robots.txt) |
| SEO routes | ✓ `/opengraph-image`, `/icon`, `/apple-icon`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`; Person JSON-LD present; canonical + OG/Twitter tags |

## Fixes applied in this pass

1. **zod out of the initial bundle** — schema split into `src/lib/contactSchema.ts`, dynamically imported by the form.
2. **No 3D on software renderers** — `useWebGLSupport` now requests `failIfMajorPerformanceCaveat`, so CPU-only WebGL gets the static poster instead of a multi-second shader compile. (Headless Chrome's SwiftShader did not report the caveat, so this could not be confirmed here.)
3. **Preloader time budget** measured from navigation start (`performance.now()`), not hydration; exit speeds up or is skipped when hydration is late; CSS failsafe fades the overlay out at ~3 s even if JS is blocked.
4. OG image glow redrawn as an SVG radial gradient (satori's CSS radial-gradient rendered a hard clipped edge).

## Known issues

- `THREE.Clock: This module has been deprecated` console warnings come from `@react-three/fiber` internals with three r187 — fixed upstream only; harmless.
- In headless Chrome (software WebGL) a ~2.4 s long task appears while the hero scene initialises; on GPU hardware this should be far shorter — verify in the Performance panel on a real device.
- Contact rate limit is in-memory per server instance (light guard only).

## Still to do

- Lighthouse (desktop ≥ 90, mobile ≥ 80) and axe (0 serious/critical) on the deployed preview URL.
- Real-device checks: iOS Safari, Android Chrome, Firefox, Safari; keyboard walkthrough of project modal and flip cards; screen-reader pass.
