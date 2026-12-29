# Mohammed Zubair — Portfolio

A cinematic, 3D-animated developer portfolio built with React, TypeScript, Three.js (via React Three Fiber), GSAP ScrollTrigger, and Framer Motion.

## Stack

- **React 19 + TypeScript + Vite** — app shell and build tooling
- **Three.js / @react-three/fiber / @react-three/drei** — the hero and about-section 3D scenes (metallic clearcoat material, glass transmission shell, volumetric light accent, particles, contact shadows)
- **@react-three/postprocessing** — bloom, depth of field, vignette (high/medium device tiers only)
- **GSAP + ScrollTrigger** — scroll-driven reveals and the scroll-indicator fade
- **Lenis** — smooth scrolling (disabled automatically when the browser requests reduced motion)
- **Framer Motion** — page transitions, magnetic buttons, loading screen, micro-interactions
- **Tailwind CSS v4** — styling, using a small custom theme (`src/index.css`) for the dark/silver/electric-blue palette

## Getting started

```bash
npm install
npm run dev        # start the dev server
npm run build       # type-check + production build to dist/
npm run preview     # preview the production build locally
```

## Netlify deployment

This project is configured for Netlify by `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js version: `20`
- SPA fallback: redirects every route to `index.html`

In Netlify, connect the GitHub repository and deploy with the settings above. The
initial deployment will not require manual build-setting overrides.

## Project structure

```
src/
  components/   Reusable UI + 3D pieces (Navigation, MagneticButton, GlassCard,
                HeroScene, AboutVisual, FooterOrb, SceneEnvironment, SceneErrorBoundary...)
  sections/     One file per page section (Hero, About, Skills, Projects, Experience, Contact)
  data/         content.ts — all copy, skills, projects, experience in one place
  hooks/        useDeviceCapability — picks a "high" / "medium" / "low" rendering tier
                based on GPU support, cores, memory and prefers-reduced-motion
  lib/          smoothScroll.tsx — Lenis + GSAP ScrollTrigger wiring
```

## Performance & accessibility notes

- All 3D scenes read a `tier` ("high" | "medium" | "low") from `useDeviceCapability` and
  scale particle counts, post-processing, and shadow resolution accordingly. On `"low"`
  tier devices (or when the OS/browser requests reduced motion), the 3D canvases are
  replaced with a lightweight static gradient block instead.
- `prefers-reduced-motion: reduce` disables Lenis smooth scrolling and GSAP's scrub
  animations use the global CSS reduced-motion override in `index.css`.
- Every `<Canvas>` is wrapped in `SceneErrorBoundary` so that a WebGL or asset failure
  degrades to a static visual instead of crashing the page.
- The environment lighting/reflections for the metallic materials are generated
  **procedurally on-device** (`SceneEnvironment.tsx`, using three.js's `RoomEnvironment`)
  rather than fetched from a remote HDRI CDN — this avoids an external dependency and
  keeps the hero scene working even with no network access after the initial page load.

## Things to personalize before you deploy

- **`public/resume.pdf`** is a placeholder — replace it with your real resume PDF (same filename, or update the link in `src/sections/Hero.tsx`).
- **Project links**: `src/data/content.ts` → `projects[].github` / `.demo` are left unset per the brief ("do not invent project URLs"). Add them once the repos/demos are public and wire them into `src/sections/Projects.tsx`'s Code / Live Demo buttons.
- **Fonts**: `index.html` loads Space Grotesk + Inter from Google Fonts. Swap for self-hosted fonts if you need to avoid the external request entirely.
- **Favicon**: `public/favicon.svg` is the Vite default — replace with your own mark.

## Known trade-offs

- The production bundle is a single ~1.6 MB JS chunk (mostly Three.js + postprocessing). For a
  portfolio site this is an acceptable one-time load, but if you want to optimize further,
  code-split the 3D scenes with `React.lazy` so above-the-fold content (nav, hero text) can
  paint before the Three.js bundle finishes downloading.
