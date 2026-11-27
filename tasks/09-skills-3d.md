# Task 09 — Skills Section with 3D Tech Sphere

**Owns:** `src/components/sections/SkillsSection.tsx`, `src/components/three/SkillsSphere.tsx`.
**Depends on:** `profile.skills` (stub if missing), R3F + drei, `react-icons/si`. Use skills `react-three-fiber`, `threejs-webgl`.

## Layout (`id="skills"`, index `04`, eyebrow "Toolkit", title "The stack I think in.")
Desktop: two columns — 3D sphere left (sticky while the list scrolls), categorized list right. Mobile: sphere on top (smaller), list below.

### A. 3D Tech Sphere
- All skills placed on a sphere using a **Fibonacci sphere** distribution (radius ~2.4).
- Each skill rendered as drei `<Html>` occluded label **or** `<Text>` + icon sprite (prefer `<Text>` / instanced sprites for performance; `<Html>` only if < 40 items and FPS stays good). Billboard toward camera.
- Auto-rotates slowly; **drag to rotate** with inertia (`OrbitControls` with `enableZoom={false}`, `enablePan={false}`, `autoRotate`, damping), `data-cursor="drag"` on the canvas wrapper.
- Hover a label: scales 1.4, colored with its category color, others dim to 40%; a tooltip shows the category.
- **Linked filter:** hovering a category in the list highlights that category's labels on the sphere (shared state via a tiny zustand-free React context or `useSyncExternalStore` store) and vice-versa.
- Inner wireframe icosahedron + faint glow core for depth.
- Pause when off-screen, DPR cap, dynamic import with `ssr:false`.
- **Fallback** (no WebGL / reduced motion / very small screens): a static, nicely laid-out cloud of tags.

### B. Categorized list
- One block per `SkillGroup` with category color: header (icon + name + count), tags with brand icons (`Si*` from react-icons).
- Tag hover: icon takes brand color, tag lifts, glow.
- Below: an infinite **double marquee** of all tech logos (opposite directions), pausing on hover.

## Category colors
Frontend `#22D3EE` · Backend `#7C5CFF` · AI/ML `#F472B6` · DevOps & Cloud `#F59E0B` · Databases `#34D399` · Tools `#A1A1AA`.

## Acceptance Criteria
- [ ] Sphere is draggable, auto-rotates, hover/filters work, ≥ 55fps desktop
- [ ] List ↔ sphere highlighting is linked both ways
- [ ] Keyboard users get the full skill list (sphere is `aria-hidden`, list is the accessible source)
- [ ] Fallback renders without WebGL
