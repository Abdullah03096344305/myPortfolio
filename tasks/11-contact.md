# Task 11 — Contact Section & Form

**Owns:** `src/components/sections/ContactSection.tsx`, `src/components/sections/contact/ContactForm.tsx`, `src/app/actions/contact.ts`.
**Depends on:** `profile` (stub if missing), `zod`, `resend` (install if missing). Works without an API key (falls back to `mailto:`).

## Layout (`id="contact"`, index `06`, eyebrow "Contact", title "Let's build something great.")
- Giant headline with gradient sweep on hover; subline with `profile.availability`.
- **Left:** contact methods as large interactive rows — Email, Phone, LinkedIn, GitHub, Location.
  - Hover: row background fills from left (clip-path), arrow `↗` rotates, `data-cursor="link"`.
  - **Copy email** button → copies to clipboard, toast "Copied!" (motion AnimatePresence), `aria-live`.
- **Right:** form inside `GradientBorderCard` (animated conic border):
  - Fields: Name, Email, Subject (select: Full-time role / Freelance project / Collaboration / Just saying hi), Message. Floating labels, focus glow.
  - Honeypot field + min time-to-submit check (anti-spam).
  - Submit = magnetic gradient button with loading spinner → success state (checkmark draw animation + "Thanks, I'll reply within 24h") / error state.
- Bottom: big magnetic circular "Say hello" button that opens `mailto:`.

## Server Action — `src/app/actions/contact.ts`
- `"use server"`; validate with zod (name 2–80, email, subject enum, message 10–2000).
- If `process.env.RESEND_API_KEY` exists: send via Resend to `CONTACT_TO_EMAIL` (fallback `profile.email`), `replyTo` = sender. Else return `{ ok:false, fallback:"mailto" }` and the client opens a prefilled `mailto:`.
- Simple in-memory rate limit per IP (3/min) as a light guard.
- Returns typed `{ ok: boolean; error?: string; fieldErrors?: Record<string,string> }`; use `useActionState` on the client.
- Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to `.env.example` (never commit real keys).

## Acceptance Criteria
- [ ] Form validates on client + server, shows inline field errors
- [ ] Works end-to-end with a Resend key; degrades to `mailto:` without one
- [ ] Fully keyboard accessible, labels linked, errors announced
- [ ] Copy-to-clipboard works and is announced
