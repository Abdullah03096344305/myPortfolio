# Abdullah Nazir Awan — Portfolio

Single-page, 3D-animated portfolio for **Abdullah — Software Engineer** (full-stack SaaS · AI features · DevOps).

**Live:** [abdullah-portfolio-eight-theta.vercel.app](https://abdullah-portfolio-eight-theta.vercel.app) · **Repo:** [github.com/Abdullah03096344305/myPortfolio](https://github.com/Abdullah03096344305/myPortfolio)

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

Covers are picked up automatically when the file exists; otherwise a gradient placeholder is shown. Projects are listed in the order they appear in `profile.projects`; set `featured: true` for the large rows and `false` for the grid.
Convert a screenshot with: `magick shot.png -resize 1600x1000^ -gravity north -extent 1600x1000 -quality 82 cover.webp`.

## Contact form

The form posts to a Server Action (`src/app/actions/contact.ts`). Environment variables:

| Var | Purpose |
|---|---|
| `RESEND_API_KEY` | Enables sending via Resend. Without it the form opens a prefilled `mailto:` |
| `CONTACT_TO_EMAIL` | Inbox that receives messages (defaults to `profile.email`) |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend (defaults to `onboarding@resend.dev`) |

## Deploy (Vercel)

Code lives on GitHub; Vercel builds and hosts it. Pushing to `main` deploys to production, and other branches get preview URLs.

1. Push to GitHub: `git push` (the repo is set up to use the account's SSH key).
2. In Vercel, import `Abdullah03096344305/myPortfolio` (or link it from the CLI with `vercel link`).
3. Add environment variables in **Project → Settings → Environment Variables**: `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Without them the contact form opens a prefilled email instead of sending.
4. If you add a custom domain, update `profile.siteUrl` (used for the canonical URL, OG image and sitemap) and redeploy.

CLI alternative: `npm i -g vercel && vercel login && vercel --prod`.

Do not use GitHub Pages: it serves static files only, which would break the contact form's server action and the generated share image.

## Quality

Results of the last QA pass (headless Chrome checks, build and lint) and remaining manual checks are in [`tasks/QA-REPORT.md`](tasks/QA-REPORT.md). Lighthouse and axe still need to run against the deployed URL.

## Project structure

```
src/app/          layout (metadata, preloader boot), page (JSON-LD), OG image, icons, sitemap, robots, manifest, actions/
src/components/   layout/ sections/ three/ ui/ effects/
src/data/         profile.ts (content), site.ts (UI copy), types.ts
src/lib/          utils, gsap, contact helpers & schema, intro
tasks/            task specs, RULES/REQUIREMENTS, QA-REPORT.md
```
