# Task 06 — About Section

**Owns:** `src/components/sections/AboutSection.tsx`.
**Depends on:** `profile` (stub if missing). Uses `SectionHeading`, `TiltCard`, `Counter` from `ui/` if present; otherwise implement minimal local versions inside the section file.

## Layout (`id="about"`, heading index `01`, eyebrow "About", title "Engineer who ships products, not just code.")
- Two columns on desktop (5/7 grid), stacked on mobile.
- **Left — portrait card:** `profile.photo` in a `TiltCard` with:
  - gradient border frame, subtle duotone (violet→cyan) on idle that fades to full color on hover
  - floating badge chips orbiting the card corners: "Next.js", "Supabase", "AI", "DevOps" — small float animation, parallax on pointer
  - if photo missing → stylized monogram "AA" placeholder with gradient mesh
- **Right — story:**
  - `profile.about` paragraphs with **scroll-linked word reveal**: words start at 20% opacity and light up to 100% as you scroll (GSAP ScrollTrigger scrub over the paragraph).
  - Quick facts row (mono): 📍 Lahore, Pakistan · 🎓 BSCS, UET Lahore · 💼 Associate SE @ TechRoniqs
  - **Stats grid** (2×2 / 4 cols): `profile.stats` with `Counter` count-up, gradient numbers, hairline dividers; hover: card lifts with accent glow.
  - Buttons: "Download résumé", "Let's talk" (→ `#contact`).

## Acceptance Criteria
- [ ] Word reveal is scrubbed by scroll and instantly full-opacity under reduced motion
- [ ] Counters animate once when visible and show final values without JS
- [ ] Photo uses `next/image` with `sizes` and `priority={false}`; no CLS
- [ ] Readable and balanced at 360px width
