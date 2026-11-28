# Portfolio · Zain Ibn-e-Abbas

A minimalist portfolio with a light 3D scene. Built with React, TypeScript, Vite, Tailwind CSS v4, Three.js (React Three Fiber + Drei), GSAP ScrollTrigger, Framer Motion, and Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Needs Node 20 or newer.

## Edit your content (one file)

Everything personal lives in **`src/data/content.ts`**: name, links, about text, projects, skills, timeline.

**Before you publish, change these:**

1. `profile.email`: replace `your.email@example.com` with your real email (used by the contact link and form).
2. `profile.formEndpoint` (optional): paste a [Formspree](https://formspree.io) URL so the form sends directly. If left empty, the form opens the visitor's mail app instead.
3. Check the `role` line of each project and the `timeline` entries so they match exactly what you did.

### Add a project

Add one object to the `projects` array in `content.ts` and copy its figures into `public/img/<project>/`. A case-study page and gallery entry are generated automatically at `#/project/<slug>`. Fields: overview, problem, objectives, role, tech, process, challenges, visuals, outcome, metrics, links.

### Add skills or timeline entries

Add items to `skillGroups` or `timeline`. Only list what you can talk about in an interview.

## How the 3D works

- `src/components/Scene.tsx`: one small scene (rounded blocks, a glowing orb, fog, soft shadow). The camera and objects move between per-section keyframes as you scroll. Each section tells the scene where to stand and how much to dim, so it never sits behind a paragraph.
- Three.js is lazy-loaded, so the text appears first.
- Adaptive quality: low-power and touch devices get a lighter scene; a performance monitor lowers resolution if frames drop; no WebGL means a static gradient fallback; `prefers-reduced-motion` gets a still scene and no scroll animation.

## Deploy to GitHub Pages

1. Create a repo named `zain-ibne-abbas.github.io` (or any name) and push this project to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.

The site uses hash routing and relative asset paths, so it works at both `username.github.io` and `username.github.io/repo-name`.

## Structure

```
src/
  components/   Scene, Nav, Hero, About, Projects, DesignSystem, Skills, Experience, Contact, Intro, ui
  pages/        Home, CaseStudy
  data/         content.ts  <- your content
  lib/          scroll, device detection, GSAP effects, scene state
public/img/     project figures
```
