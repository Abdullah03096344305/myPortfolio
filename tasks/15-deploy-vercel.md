# Task 15 — Deploy to Vercel

**Owns:** Vercel project config, env vars, domain, `README.md` (project root).
**Depends on:** a building project (`pnpm build` passes). Independent of which sections are complete — can deploy a preview at any time.

## Steps
1. Ensure git repo initialized, `.gitignore` excludes `.env*`, `node_modules`, `.next`, `.vercel`. Push to GitHub (new repo, e.g. `abdullah-portfolio`) — ask Abdullah before creating/pushing.
2. Install Vercel CLI if missing: `npm i -g vercel`; `vercel login` (Abdullah runs it: `! vercel login`).
3. `vercel link` → new project (or link existing `abdullah-portfolio-eight-theta`).
4. Env vars (Production + Preview): `RESEND_API_KEY`, `CONTACT_TO_EMAIL` via `vercel env add` (only if contact form email is wanted).
5. Preview deploy: `vercel` → verify the preview URL (all sections, 3D, form, OG image).
6. Production: `vercel --prod`. Default Node.js runtime; no `runtime = 'edge'` anywhere.
7. Optional: custom domain (e.g. `abdullahawan.dev`) via `vercel domains`; then update `profile.siteUrl` and redeploy.
8. Enable Vercel Web Analytics + Speed Insights (`@vercel/analytics`, `@vercel/speed-insights`, add components to `layout.tsx`).
9. Write root `README.md`: overview, stack, how to edit content (`src/data/profile.ts`), add project images, run locally, deploy.

## Acceptance Criteria
- [ ] Production URL live, HTTPS, all sections working
- [ ] OG preview correct on LinkedIn/WhatsApp
- [ ] Analytics receiving data
- [ ] README explains how to update content without touching components
