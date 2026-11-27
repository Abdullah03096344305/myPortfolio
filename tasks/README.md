# Task Board — Abdullah Portfolio

Read `../RULES.md` and `../REQUIREMENTS.md` before any task. Every task is **independent**: it states what it owns, its contracts, and how to stub anything missing, so tasks can be done in any order or in parallel. The suggested order below is simply the most efficient.

| ✓ | # | Task | Owns | Key tech |
|---|---|---|---|---|
| [x] | 00 | [Project setup](00-project-setup.md) | configs, layout, lib, hooks | Next 16, Tailwind v4 |
| [x] | 01 | [Content data](01-content-data.md) | `src/data/*` | TypeScript |
| [x] | 02 | [Design system](02-design-system.md) | `globals.css`, `components/ui/*` | motion, CSS |
| [x] | 03 | [Navbar & footer](03-navbar-footer.md) | `components/layout/*` | motion, IO |
| [x] | 04 | [Smooth scroll & cursor](04-smooth-scroll-cursor.md) | `components/effects/*` | Lenis, GSAP, motion |
| [x] | 05 | [Hero + 3D](05-hero-3d.md) | `HeroSection`, `three/HeroScene` | R3F, drei, GSAP |
| [x] | 06 | [About](06-about.md) | `AboutSection` | GSAP scrub, motion |
| [x] | 07 | [Experience timeline](07-experience-timeline.md) | `ExperienceSection` | ScrollTrigger |
| [x] | 08 | [Projects showcase](08-projects-showcase.md) | `ProjectsSection`, modal | motion layoutId |
| [x] | 09 | [Skills 3D sphere](09-skills-3d.md) | `SkillsSection`, `three/SkillsSphere` | R3F, drei |
| [x] | 10 | [Education & credentials](10-education-credentials.md) | `EducationSection` | CSS 3D flip |
| [x] | 11 | [Contact](11-contact.md) | `ContactSection`, server action | Resend, zod |
| [x] | 12 | [Preloader](12-preloader-intro.md) | `layout/Preloader` | GSAP |
| [x] | 13 | [SEO & metadata](13-seo-metadata.md) | metadata, OG, sitemap | Metadata API |
| [~] | 14 | [Performance & a11y QA](14-performance-a11y-qa.md) — partial, see [QA-REPORT](QA-REPORT.md) | cross-cutting fixes | Lighthouse, axe |
| [ ] | 15 | [Deploy](15-deploy-vercel.md) | Vercel, README | Vercel CLI |

**Parallel tracks** (after 00): {01, 02} → {03, 04, 12, 13} and {05 … 11} → 14 → 15.

## Assets still needed from Abdullah
See `REQUIREMENTS.md §6` — photo, project screenshots + links, optional logos, domain, Resend key.
