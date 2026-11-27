# Task 07 — Experience Timeline

**Owns:** `src/components/sections/ExperienceSection.tsx` (+ `ExperienceCard` inside or in `sections/experience/`).
**Depends on:** `profile.experience` (stub if missing), GSAP. Use skill `gsap-scrolltrigger`.

## Layout (`id="experience"`, index `02`, eyebrow "Experience", title "Where I've built things.")
- Vertical timeline: center line on desktop (cards alternate left/right), left line on mobile.
- **Scroll-drawn line:** an SVG/DIV line whose `scaleY` grows 0→1 scrubbed from section top to bottom, with a glowing gradient "head" dot traveling with it.
- **Nodes:** each entry has a dot on the line that fills with accent + pulse ring when the line passes it (ScrollTrigger `onEnter`).
- **Cards** (`.glass`, `TiltCard` max 6 if available):
  - Top row: company logo (or initial avatar), company, role, type badge (`Full-time` accent / `Internship` muted), date range mono, location.
  - Summary + highlights with ▹ bullets; numbers (5,000+, 12%) highlighted with `.text-gradient`.
  - Tech tags row.
  - Hover: lift, border becomes gradient, a spotlight follows the cursor, "current role" card has a persistent soft glow + "Now" pill.
  - Enter animation: slide from the side they sit on + fade, stagger highlights.
- Expand/collapse "More" for highlights on mobile (keeps cards short).

## Acceptance Criteria
- [ ] Line draws smoothly with scroll in both directions (scrub, not one-shot)
- [ ] Current role (TechRoniqs) is visually emphasised
- [ ] Semantic markup: `<ol>` of `<li><article>` with `<time dateTime>`
- [ ] Reduced motion: line fully drawn, cards static
