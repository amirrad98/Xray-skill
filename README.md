# Xray Ops Dashboard

Frontend-only React dashboard for planning and documenting a private Xray/VLESS deployment workflow without storing secrets or generating connection URIs.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router
- Lucide React
- Vitest + React Testing Library

## Safety boundaries

- Educational and defensive content only
- No stealth tuning, bypass tactics, or exploit steps
- No private keys, passwords, UUID secrets, or full connection URIs in local storage
- All sample values are fake placeholders
- Users must comply with local law and platform policy

## Pages

- Landing page
- Architecture page
- Deployment planner
- Server inventory
- Connection profile builder
- Clean IP explainer
- Settings and privacy controls

## Local storage

The app stores only:

- Theme preference
- Animation preference
- Deployment checklist progress
- Local mock server inventory metadata

The app does not store generated credentials or secret material.

## Scripts

```bash
npm install
npm run dev
npm run test
npm run build
```

## Project structure

```text
src/
  app/            providers and routing
  components/     shared layout and UI primitives
  data/           mock content and seeded demo state
  features/       planner, inventory, and SVG visualizations
  lib/            storage and safety helpers
  pages/          route-level screens
  test/           smoke and persistence tests
  types/          shared TypeScript models
```

## Parallel role contributions

- Product Architect: defined the route map, persistence boundaries, and feature ownership.
- UI Designer: set the dark-first visual system, spacing, typography, and motion rules.
- Frontend Engineer: implemented routing, forms, local state, persistence, and page composition.
- Visualization Agent: built the architecture SVG and clean-IP comparison diagram.
- QA Agent: covered smoke routing, persistence, and storage-reset behavior with Vitest.
- Docs Agent: produced this README and the project overview.
