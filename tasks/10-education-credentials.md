# Task 10 — Education, Certifications & Leadership

**Owns:** `src/components/sections/EducationSection.tsx`.
**Depends on:** `profile.education`, `profile.certifications`, `profile.leadership` (stub if missing). Uses `ui/` primitives if present.

## Layout (`id="education"`, index `05`, eyebrow "Credentials", title "Learning, certified & community-driven.")

Bento grid (CSS grid, 12 cols desktop / 1 col mobile):

1. **Education tile (large, 7 cols):** UET Lahore crest/initials, "Bachelor of Computer Science", 2022 – 2026, Lahore. Animated progress bar "2022 ━━━━━━━ 2026" filling on view. Background: subtle animated grid pattern with a moving light sweep. Hover: tilt + glow.
2. **Certifications (5 cols, stacked 3 cards):** DevOps — Corvit Systems; SQL (Advanced) — HackerRank; UX Design Professional — Google.
   - Each card **flips in 3D on hover / focus / tap** (`rotateY(180deg)`, `backface-visibility:hidden`): front = issuer logo + name; back = what it covers + "Verify ↗" link if `url` exists.
3. **Leadership & community (full width):** MLSA UET Lahore, GDG Lahore, ACM & SOFTEC Ambassador (2 years).
   - Cards with org badge, role, description; a highlighted "2 years · events & mentoring" stat.
   - Below: slow marquee of community/org names in outlined display text that fills with gradient on hover.

## Acceptance Criteria
- [ ] Bento grid responsive and balanced at all breakpoints
- [ ] Flip cards work with mouse, keyboard (focus) and touch (tap toggles); content readable without flipping for screen readers (back text is not `aria-hidden`)
- [ ] Reduced motion: no flip animation — back content shown below front instead
