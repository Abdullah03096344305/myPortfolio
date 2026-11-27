# Task 05 — Hero Section with 3D Scene

**Owns:** `src/components/sections/HeroSection.tsx`, `src/components/three/HeroScene.tsx` (+ helpers in `src/components/three/hero/`).
**Depends on:** three/R3F/drei installed; `profile` (stub if missing). Use skills: `react-three-fiber`, `threejs-webgl`, `gsap-scrolltrigger`.

## Layout
- Full viewport (`min-h-[100svh]`), `id="hero"`. 3D canvas absolutely positioned behind/right of the text.
- Content (left-aligned, bottom-weighted):
  1. Mono eyebrow: `● Available — {profile.availability}` with a pulsing green dot
  2. `<h1>` **"Abdullah"** — giant display type, chars stagger up from a mask on load
  3. "Software Engineer —" + **rotating role** from `profile.roles` (vertical slot-machine swap every 2.5s, `aria-live="polite"`)
  4. Tagline (1 line, muted)
  5. CTAs: `View my work` (primary → `#projects`) and `Download résumé` (outline), both in `MagneticWrap`
  6. Social icon row (GitHub, LinkedIn, Email)
- Bottom-center: "Scroll" indicator (mouse outline with moving dot); bottom-right: `Lahore, PK · {local time}` mono.

## 3D Scene (`HeroScene`)
- `<Canvas dpr={[1,1.75]} camera={{ position:[0,0,5], fov:45 }} gl={{ antialias:true, alpha:true }}>`
- **Centerpiece:** an icosahedron (detail 20–64) with `MeshTransmissionMaterial` (drei) or `MeshDistortMaterial` — iridescent glass, violet/cyan tint, slow distort animation. On lower GPUs (`PerformanceMonitor` decline) fall back to `MeshDistortMaterial`.
- **Orbiting elements:** 3–5 small floating shapes (torus, rounded box, octahedron) using `<Float>` with accent colors.
- **Particle field:** ~1,500 points (`<Points>`) in a sphere shell, slow rotation, additive blending, size attenuation.
- **Interaction:** pointer moves rotate the group (lerped, max ±0.3 rad) and shift lights; hovering the blob increases distortion + emissive (spring); clicking spawns a ripple pulse (scale bounce).
- **Scroll:** GSAP ScrollTrigger (scrub) on `#hero`: blob moves up & scales down, particles spread out, canvas opacity → 0 by the end of the hero.
- Lighting: `<Environment preset="city" />` (or lightweight HDR) + two colored point lights (violet, cyan).
- Optional postprocessing: subtle `Bloom` (intensity ≤ 0.6) only when `PerformanceMonitor` reports good FPS.
- **Performance:** load via `next/dynamic(() => import(...), { ssr:false, loading: () => <HeroPoster/> })`; `frameloop="demand"`/pause when hero off-screen; `<AdaptiveDpr pixelated />`; dispose on unmount.
- **Fallbacks:** No WebGL or reduced motion → `<HeroPoster/>`: static CSS radial-gradient orb with blur + SVG noise (looks intentional, not broken). Mobile: particles 600, no transmission material.

## Acceptance Criteria
- [ ] Text is visible and LCP happens before the 3D loads (canvas never blocks the h1)
- [ ] Scene reacts to mouse, hover and scroll smoothly (≥ 55fps on mid laptop)
- [ ] Fallback poster shows with WebGL disabled and with reduced motion
- [ ] Only one `<h1>` on the page
