# Abdullah Nazir Awan — Portfolio

Single-page, 3D-animated portfolio for **Abdullah — Software Engineer** (full-stack SaaS · AI features · DevOps).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · three.js + React Three Fiber + drei · GSAP + ScrollTrigger · motion · Lenis · Resend · Vercel.

## Run locally

```bash
pnpm install
cp .env.example .env.local   # optional: contact form email (see below)
pnpm dev                     # http://localhost:3000
pnpm lint && pnpm build      # must pass before deploying
```

## Update content — no component changes needed

| What | Where |
|---|---|
| Name, summary, experience, projects, skills, education, socials | `src/data/profile.ts` |
| UI copy (section titles, buttons, form labels, SEO text) | `src/data/site.ts` |
| Profile photo | `public/images/abdullah.webp` (≥ 800×1000) |
| Résumé | `public/resume/Abdullah_Nazir_Awan.pdf` |
| Project screenshots | `public/projects/<slug>/cover.webp` (+ `1.webp`, `2.webp` … listed in `gallery`), 1600×1000 WebP |
| Project links | `projects[].links` in `profile.ts` (`live`, `github`, `caseStudy`) |

Covers are picked up automatically when the file exists; otherwise a gradient placeholder is shown.
Convert a screenshot with: `magick shot.png -resize 1600x1000^ -gravity north -extent 1600x1000 -quality 82 cover.webp`.

## Contact form

The form posts to a Server Action (`src/app/actions/contact.ts`). Environment variables:

| Var | Purpose |
|---|---|
| `RESEND_API_KEY` | Enables sending via Resend. Without it the form opens a prefilled `mailto:` |
| `CONTACT_TO_EMAIL` | Inbox that receives messages (defaults to `profile.email`) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend (defaults to `onboarding@resend.dev`) |

## Deploy (Vercel)

```bash
npm i -g vercel
vercel login
vercel link            # new project, or the existing one
vercel env add RESEND_API_KEY production   # optional, repeat for preview / CONTACT_TO_EMAIL
vercel                 # preview
vercel --prod          # production
```

If you add a custom domain, update `profile.siteUrl` (used for canonical URL, OG image, sitemap) and redeploy.

## Project structure

```
src/app/          layout (metadata, preloader boot), page (JSON-LD), OG image, icons, sitemap, robots, manifest, actions/
src/components/   layout/ sections/ three/ ui/ effects/
src/data/         profile.ts (content), site.ts (UI copy), types.ts
src/lib/          utils, gsap, contact helpers & schema, intro
tasks/            task specs, RULES/REQUIREMENTS, QA-REPORT.md
```
