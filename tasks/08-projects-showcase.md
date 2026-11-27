# Task 08 — Projects Showcase & Case-Study Modal

**Owns:** `src/components/sections/ProjectsSection.tsx`, `src/components/sections/projects/*` (ProjectCard, ProjectModal, FeaturedProject).
**Depends on:** `profile.projects` (stub if missing), `motion`. Uses `TiltCard`/`Tag`/`Button` if present, otherwise local minimal versions. Use skills `motion-framer`, `gsap-scrolltrigger`.

## Layout (`id="projects"`, index `03`, eyebrow "Selected Work", title "Products I've engineered.")

### A. Featured projects (Semantic Spy, greenfinder) — large rows
- Alternating image/text rows. Image side: browser-frame mockup containing `cover` (gradient placeholder with project name if missing).
  - Hover on mockup: image scales 1.05, a glowing border in the project `accent`, `data-cursor="view"`; screenshot scrolls vertically inside the frame (long screenshot pan) if `gallery` exists.
  - Scroll parallax: mockup moves at 0.9×, text at 1.0× (ScrollTrigger scrub, ±40px).
- Text side: index `01`, status pill (Live / In Progress with pulsing dot), name (display), tagline, 2–3 highlights, **metrics chips**, tech tags, buttons: "Case study" (opens modal), "Live", "GitHub" (only render links that exist).

### B. Other projects (DocMate, APIO) — card grid (2 columns)
- `TiltCard` with spotlight in project `accent`, icon/emoji header, name, tagline, tech tags. Hover reveals a "Read more →" arrow sliding in; whole card opens the modal.

### C. Case-study modal (`ProjectModal`)
- motion `layoutId` shared-element transition from card → modal (cover image morphs).
- Content: hero cover, overview, **Architecture** bullets rendered as a small node-flow diagram (e.g. for Semantic Spy: `Client → Supabase Edge Fn → Job Queue → Puppeteer Scraper → Claude/DeepSeek → Structured Report`, `Stripe ↔ Credits/RLS`) built with simple flex boxes + animated SVG connector dashes.
- Highlights, tech stack, gallery carousel (drag/swipe), links.
- Accessible dialog: `role="dialog"`, `aria-modal`, focus trap, `Esc` & backdrop close, restore focus, `lenis.stop()` while open (if Lenis exists), body scroll lock.
- Deep link: `?project=<slug>` opens the modal on load (use `useSearchParams` in a Suspense boundary).

## Acceptance Criteria
- [ ] Featured projects are clearly dominant; Semantic Spy first
- [ ] Every card has a meaningful hover (lift + glow + extra info)
- [ ] Modal transition is smooth, accessible and deep-linkable
- [ ] Missing images/links degrade gracefully (no broken image icons, no dead buttons)
