# Vision71 UI Kit (`@vision71/ui` v1.0.0)

Reusable, accessible, TypeScript-first React 19 component library for Vision71 Technologies.

## Objectives
- Reduce repetitive frontend development across Vision71 projects.
- Establish consistent typography, spacing, colors, and component states.
- Provide an independently installable npm package (`@vision71/ui`) with full documentation and an integration demo.

## Technology Stack
- **React 19** + **TypeScript 5.8**
- **Tailwind CSS 4** + CSS Custom Properties (OKLCH light & dark themes)
- **Radix UI** primitives (Dialog, AlertDialog, Select, Checkbox, RadioGroup, Switch, Label, Tooltip, Separator, Slot)
- **Class Variance Authority (CVA)** + `clsx` + `tailwind-merge`
- **Lucide React** + **Sonner**
- **Vitest** + **React Testing Library** + **axe-core** + **Playwright**

## Repository Structure
- `packages/ui` — `@vision71/ui` reusable component library
- `apps/docs` — Interactive documentation & component showcase
- `apps/integration-demo` — Customer Management Dashboard consuming `@vision71/ui`
- `apps/ai-review-demo` — Vision71 AI Review Patterns (human-in-the-loop AI suggestion review)
- `tests/` — Unit, accessibility (`axe-core`), and Playwright E2E tests
- `scripts/verify.ps1` — Repeatable verification pipeline
- `docs/` & `evidence/` — Architecture, testing, accessibility, and verification reports

## Commands
- `npm install` — Install workspace dependencies
- `npm run build:ui` — Build `@vision71/ui` ESM + `.d.ts` + `styles.css`
- `npm run dev:docs` — Start documentation portal (`http://localhost:5173`)
- `npm run dev:demo` — Start integration demo (`http://localhost:5174`)
- `npm run dev:ai-review` — Start AI Review Patterns demo (`http://localhost:5175`)
- `npm run build` — Build UI package, docs, and integration demo
- `npm test` — Run unit and `axe-core` accessibility tests
- `npm run test:e2e` — Run Playwright E2E & responsive tests
- `npm run pack:ui` — Generate `@vision71/ui` npm tarball in `dist-tarball/`
