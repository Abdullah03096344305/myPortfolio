# Task 13 — SEO, Metadata & Social Sharing

**Owns:** `metadata` export in `src/app/layout.tsx`, `src/app/opengraph-image.tsx`, `src/app/icon.tsx` (or `icon.svg`), `src/app/apple-icon.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, JSON-LD script.
**Depends on:** `profile` (stub if missing). Read Next.js docs in `node_modules/next/dist/docs/` for the Metadata API before writing.

## Steps
1. `metadata`:
   - `metadataBase: new URL(profile.siteUrl)`
   - title default `"Abdullah Nazir Awan — Software Engineer"`, template `"%s · Abdullah"`
   - description from `profile.summary` (≤ 160 chars version)
   - keywords: Software Engineer Lahore, Next.js developer, React, TypeScript, Supabase, SaaS, AI integration, DevOps, MERN
   - `authors`, `creator`, `openGraph` (type `profile`, locale `en_US`), `twitter` (`summary_large_image`), `alternates.canonical: "/"`, `robots` index/follow
   - `viewport`/`themeColor: "#07070B"` via `export const viewport`
2. `opengraph-image.tsx` (ImageResponse, 1200×630): dark bg, violet/cyan glow blobs, "Abdullah" giant, "Software Engineer · Next.js · AI · DevOps", URL bottom; load Space Grotesk font file.
3. Favicon: "AA" monogram on gradient rounded square (`icon.tsx` 32×32, `apple-icon.tsx` 180×180).
4. `sitemap.ts` (single URL, `changeFrequency: "monthly"`), `robots.ts` (allow all, sitemap link), `manifest.ts` (name, short_name "Abdullah", theme/bg colors, icons).
5. JSON-LD `<script type="application/ld+json">` in `page.tsx`: `Person` with name, jobTitle, url, email, address (Lahore, PK), `alumniOf` (UET Lahore), `worksFor` (TechRoniqs), `sameAs` (GitHub, LinkedIn), `knowsAbout` (top skills).
6. Ensure heading hierarchy (single h1) and descriptive link text across the page.

## Acceptance Criteria
- [ ] OG image renders at `/opengraph-image` and previews correctly (opengraph.xyz / LinkedIn Post Inspector)
- [ ] JSON-LD validates in Google Rich Results Test
- [ ] `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` served
- [ ] Lighthouse SEO = 100
