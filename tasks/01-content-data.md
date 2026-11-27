# Task 01 — Content Data Layer

**Owns:** `src/data/types.ts`, `src/data/profile.ts`, `public/resume/`.
**Depends on:** a TS project with `@/*` alias (if missing, just create the two files — they have no runtime deps).

## Goal
One typed source of truth for every piece of copy on the site, filled from the résumé `/home/hp/Abdullah/Abdullah_Nazir_Awan.pdf`. Every other task reads from here.

## 1. Types — `src/data/types.ts` (this is the contract; keep it exact)
```ts
export type SocialKey = "github" | "linkedin" | "email" | "phone" | "website";
export interface Social { key: SocialKey; label: string; href: string }
export interface Stat { value: number; suffix?: string; label: string }

export interface Experience {
  company: string; role: string; type: "Full-time" | "Internship";
  start: string; end: string | "Present"; location: string;
  summary: string; highlights: string[]; tech: string[];
  logo?: string; url?: string;
}

export interface Project {
  slug: string; name: string; tagline: string;
  period?: string; status: "Live" | "In Progress" | "Academic";
  description: string; highlights: string[]; tech: string[];
  architecture?: string[];            // short bullets for the case-study modal
  metrics?: { label: string; value: string }[];
  cover?: string; gallery?: string[];
  links: { live?: string; github?: string; caseStudy?: string };
  featured: boolean; accent: string;  // hex used for card glow
}

export interface SkillGroup { name: "Frontend" | "Backend" | "AI / ML" | "DevOps & Cloud" | "Databases" | "Tools"; skills: { name: string; icon?: string }[] }
export interface Education { degree: string; school: string; start: string; end: string; location: string; notes?: string[] }
export interface Certification { name: string; issuer: string; year?: string; url?: string }
export interface Leadership { org: string; role: string; description: string }

export interface Profile {
  name: string; fullName: string; title: string; roles: string[]; // roles rotate in hero
  tagline: string; summary: string; about: string[]; location: string;
  email: string; phone: string; availability: string;
  photo: string; resumeUrl: string; siteUrl: string;
  socials: Social[]; stats: Stat[];
  experience: Experience[]; projects: Project[]; skills: SkillGroup[];
  education: Education[]; certifications: Certification[]; leadership: Leadership[];
}
```

## 2. Data — `src/data/profile.ts`
Fill every field from the résumé. Required facts:
- name `Abdullah`, fullName `Abdullah Nazir Awan`, title `Software Engineer`, location `Lahore, Pakistan`
- roles: `["Full-Stack Engineer", "SaaS Builder", "AI Integrator", "DevOps Enthusiast"]`
- email `abdullahawan.dev@gmail.com`, phone `+92-309-6344305`
- socials: GitHub `https://github.com/abdullah03096344305`, LinkedIn `https://www.linkedin.com/in/abdullah-nazir-awan-26002a262`, email `mailto:`, phone `tel:`
- siteUrl: `https://abdullah-portfolio-eight-theta.vercel.app` (update when custom domain exists)
- availability: `"Open to full-time roles & freelance SaaS projects"`
- stats (suggested): `{3,"","Professional roles"}`, `{4,"+","Shipped / in-progress products"}`, `{5000,"+","Images processed for ML"}`, `{12,"%","Model accuracy gain"}`
- experience (newest first): TechRoniqs (Associate SE, 03/2026–Present), Tier's Limited (MERN Intern, 06/2025–08/2025), AI Zaraan Software House (AI/ML Research Intern, 10/2024–02/2025) — copy bullets, extract `tech` arrays.
- projects: `semantic-spy` (featured, accent `#7C5CFF`, architecture bullets: Supabase Edge Functions + job queue, Puppeteer scraping, Claude/DeepSeek analysis, Stripe tiered billing + credit metering, RLS roles), `greenfinder` (featured, `#22D3EE`), `docmate` (FYP, `#F472B6`), `apio` (`#34D399`).
- skills: Frontend (React, Next.js, Redux, JavaScript, TypeScript, Tailwind), Backend (Node.js, Express, ASP.NET Core, Supabase, REST APIs), AI/ML (Python, TensorFlow, OpenCV, Flask, Claude API, DeepSeek), DevOps & Cloud (Docker, Kubernetes, AWS, Azure, Jenkins, Ansible, CI/CD), Databases (PostgreSQL, MySQL, MongoDB, MS SQL), Tools (Git, Stripe, Puppeteer, Figma).
- education: BSCS, UET Lahore, 2022–2026.
- certifications: DevOps Course — Corvit Systems; SQL (Advanced) — HackerRank; UX Design Professional — Google.
- leadership: MLSA UET Lahore (Member), GDG Lahore (Member), ACM & SOFTEC (Ambassador, 2 years — organizing events, mentoring students).
- `about`: 2–3 short first-person paragraphs expanding the summary (warm, confident, no clichés).
- `photo: "/images/abdullah.webp"`, `resumeUrl: "/resume/Abdullah_Nazir_Awan.pdf"`, project covers `/projects/<slug>/cover.webp`.
- Unknown links → leave `undefined` and add `// TODO(abdullah): add link`.

## 3. Assets
- Copy `/home/hp/Abdullah/Abdullah_Nazir_Awan.pdf` → `public/resume/Abdullah_Nazir_Awan.pdf`.
- Add `public/images/README.md` and `public/projects/README.md` listing the files Abdullah needs to supply (see `REQUIREMENTS.md §6`).

## Minimal stub (other tasks use this if task 01 hasn't run)
`profile.ts` exporting a `Profile` with name/title/email filled and empty arrays elsewhere.

## Acceptance Criteria
- [ ] `profile` type-checks against `Profile` with zero `any`
- [ ] Every résumé fact is present; no fabricated metrics beyond the résumé
- [ ] Résumé PDF downloadable at `/resume/Abdullah_Nazir_Awan.pdf`
