# Task 03 — Navbar, Mobile Menu & Footer

**Owns:** `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/components/effects/ScrollProgress.tsx`; mounts them in `layout.tsx`.
**Depends on:** section IDs (RULES §1.2) and `profile` (stub per task 01 if missing). UI primitives optional — fall back to plain styled elements if `ui/` is absent.

## Navbar
- Fixed top, centered floating pill (`.glass`, rounded-full) on desktop; full-width bar on mobile.
- Left: monogram **"AA"** logo (gradient text) → scrolls to `#hero`. Center: links About · Experience · Projects · Skills · Education · Contact. Right: "Résumé" button (download `profile.resumeUrl`) wrapped in `MagneticWrap`.
- **Scroll-spy:** IntersectionObserver on the section IDs; active link gets a sliding pill background using motion `layoutId="nav-active"`.
- **Hide on scroll down, show on scroll up** (translateY), always shown near top. Shrinks padding after 40px scroll.
- Smooth scroll to anchors: if `window.__lenis` exists use `lenis.scrollTo(target, { offset: -80 })`, else `element.scrollIntoView({ behavior })` (instant on reduced motion).
- Link hover: underline grows from center + slight letter-spacing change.

## Mobile menu (< 768px)
- Hamburger → animated X (two lines morph). Full-screen overlay with circular clip-path reveal from the button; links stagger in large display font with index numbers; socials at bottom.
- Focus trap, `Esc` closes, body scroll locked, `aria-expanded`/`aria-controls`.

## ScrollProgress
- 2px gradient bar at very top, `scaleX` bound to `useScroll().scrollYProgress` with spring.

## Footer
- Large faded "Let's build something." line, socials (icon buttons with tooltips), `© {year} Abdullah Nazir Awan`, "Built with Next.js, R3F & GSAP", **back-to-top** magnetic button.
- Skip link `Skip to content` → `#main` placed first in `layout.tsx`.

## Acceptance Criteria
- [ ] Active link updates while scrolling; clicking scrolls with 80px offset
- [ ] Navbar hides/shows on scroll direction; never covers focused elements
- [ ] Mobile menu fully keyboard accessible and animates smoothly
- [ ] Works whether or not Lenis (task 04) is installed
