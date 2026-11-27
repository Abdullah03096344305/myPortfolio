# Portfolio Requirements — Abdullah Nazir Awan

> Single-page, modern, 3D-animated personal portfolio for **Abdullah — Software Engineer** (Full-stack SaaS · AI features · DevOps).
> Source of truth for content: `/home/hp/Abdullah/Abdullah_Nazir_Awan.pdf` (mirrored in `src/data/profile.ts`).

---

## 1. Goals

1. Make a recruiter / client understand **who Abdullah is, what Abdullah builds, and how to get in touch within 10 seconds** of landing.
2. Show engineering craft through the site itself: real-time 3D, smooth scroll choreography, tactile hover effects — while staying **fast (Lighthouse ≥ 90 performance on desktop, ≥ 80 mobile)** and **accessible (WCAG 2.2 AA)**.
3. Highlight the strongest evidence first: current role at TechRoniqs, **Semantic Spy** (AI SaaS with Stripe + Supabase), greenfinder, AI/ML background, DevOps breadth.
4. One page, deployed on Vercel, easy to update by editing a single data file.

## 2. Audience

| Audience | What they need |
|---|---|
| Recruiters / hiring managers | Role, stack, experience timeline, résumé download, contact |
| Freelance / SaaS clients | Shipped products, outcomes, "Let's work together" CTA |
| Engineers / peers | GitHub, technical depth (architecture of Semantic Spy), clean code |

## 3. Tech Stack (fixed — do not swap)

| Concern | Choice |
|---|---|
| Framework | **Next.js 16 (App Router) + React 19 + TypeScript (strict)** |
| Styling | **Tailwind CSS v4** (CSS-first `@theme` tokens) |
| 3D | **three + @react-three/fiber + @react-three/drei** (+ `@react-three/postprocessing` optional) |
| Scroll / timeline animation | **GSAP + ScrollTrigger** (`@gsap/react` `useGSAP`) |
| Component / hover animation | **motion** (`motion/react`) |
| Smooth scroll | **lenis** (synced to GSAP ticker) |
| Icons | `lucide-react` + `react-icons/si` for tech logos |
| Forms | Server Action + **Resend** (fallback: `mailto:`) |
| Hosting | **Vercel** (Node.js runtime, no `runtime = 'edge'`) |
| Package manager | **pnpm** |

## 4. Page Structure (in order — section `id`s are a contract)

| # | Section | `id` | Key content | Signature effect |
|---|---|---|---|---|
| 0 | Preloader | — | Name reveal + progress | Letter stagger, curtain wipe |
| 1 | Navbar | — | Logo "AA", links, Résumé button | Glass blur, scroll-spy underline, magnetic buttons |
| 2 | Hero | `hero` | "Abdullah", "Software Engineer", one-line pitch, CTAs, socials | **R3F 3D scene** (distorted glass blob + particle field) reacting to mouse & scroll |
| 3 | About | `about` | Summary, photo, 4 stat counters | Text-reveal on scroll, tilt photo card |
| 4 | Experience | `experience` | TechRoniqs, Tier's Limited, AI Zaraan | Scroll-drawn timeline line, cards slide in |
| 5 | Projects | `projects` | Semantic Spy, greenfinder, DocMate, APIO | 3D tilt cards w/ spotlight hover, case-study modal |
| 6 | Skills | `skills` | Frontend / Backend / DevOps / Database / AI | **Interactive 3D tag sphere** + categorized grid |
| 7 | Education & Credentials | `education` | UET Lahore, 3 certifications, MLSA/GDG/ACM/SOFTEC | Flip/hover cards, marquee |
| 8 | Contact | `contact` | Email, phone, location, form, socials | Magnetic CTA, animated gradient border |
| 9 | Footer | — | © year, back-to-top, "Built with…" | — |

## 5. Content (from résumé)

- **Name:** Abdullah (full: Abdullah Nazir Awan) · **Title:** Software Engineer · **Location:** Lahore, Pakistan
- **Email:** abdullahawan.dev@gmail.com · **Phone:** +92-309-6344305
- **GitHub:** github.com/abdullah03096344305 · **LinkedIn:** linkedin.com/in/abdullah-nazir-awan-26002a262
- **Existing site:** abdullah-portfolio-eight-theta.vercel.app
- **Summary:** Full-stack SaaS in Next.js, React, TypeScript, Supabase; MERN + DevOps (Docker, AWS, CI/CD); AI-integrated features, subscription billing, scalable backends.
- **Experience:** TechRoniqs — Associate SE (03/2026–Present) · Tier's Limited — MERN Intern (06/2025–08/2025) · AI Zaraan — AI/ML Research Intern (10/2024–02/2025; 5,000+ images, +12% accuracy)
- **Projects:** Semantic Spy (07/2026–Present) · greenfinder (09/2026–Present) · DocMate (FYP) · APIO
- **Education:** BS Computer Science, UET Lahore, 2022–2026
- **Skills:** React, Next.js, Redux, JS, TS · Node, Express, ASP.NET Core · Docker, Kubernetes, AWS, Azure, Jenkins, Ansible · MySQL, MongoDB, MS SQL, PostgreSQL, Supabase · Stripe, Puppeteer, Claude/DeepSeek APIs, TensorFlow, OpenCV, Flask, Python
- **Certifications:** DevOps — Corvit Systems · SQL Advanced — HackerRank · UX Design Professional — Google
- **Leadership:** MLSA UET Lahore, GDG Lahore member; ACM & SOFTEC Ambassador (2 yrs)

## 6. Assets Abdullah must provide (placeholders are used until then)

| Asset | Path | Spec |
|---|---|---|
| Profile photo | `public/images/abdullah.webp` | ≥ 800×1000, transparent or plain bg |
| Résumé PDF | `public/resume/Abdullah_Nazir_Awan.pdf` | Copy of the latest résumé |
| Project screenshots | `public/projects/<slug>/cover.webp` (+ `1.webp`, `2.webp`…) | 1600×1000, WebP |
| Project links | `src/data/profile.ts` → `projects[].links` | live URL / GitHub / case study |
| Company logos (optional) | `public/logos/<company>.svg` | SVG |
| Custom domain (optional) | Vercel | e.g. `abdullahawan.dev` |
| Resend API key (optional) | `.env.local` → `RESEND_API_KEY` | For the contact form |

## 7. Non-functional Requirements

- **Performance:** LCP < 2.5s, CLS < 0.1, INP < 200ms. 3D canvases lazy-loaded (`next/dynamic`, `ssr: false`), paused when off-screen, DPR capped at 1.75.
- **Accessibility:** semantic landmarks, keyboard navigable, visible focus, `prefers-reduced-motion` disables 3D motion / smooth scroll / heavy animation, contrast ≥ 4.5:1.
- **Responsiveness:** 360px → 2560px. Touch devices: no custom cursor, no tilt, simplified 3D.
- **Fallbacks:** No WebGL → static gradient/SVG poster. JS disabled → all content readable.
- **SEO:** metadata, Open Graph image, JSON-LD `Person`, sitemap, robots.
- **Maintainability:** all content in `src/data/profile.ts`; no hard-coded copy inside components.

## 8. Definition of Done (whole project)

- [ ] All 16 task files in `tasks/` completed and their acceptance criteria met
- [ ] `pnpm build` passes with zero TS / ESLint errors
- [ ] Lighthouse targets met on deployed URL
- [ ] Reduced-motion and no-WebGL modes verified
- [ ] Deployed to Vercel production
