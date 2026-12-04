# Testing Guide

## Commands
- `npm test` — Runs Vitest unit tests (`tests/unit/components.test.tsx`) and `axe-core` accessibility tests (`tests/a11y/accessibility.test.tsx`).
- `npm run test:e2e` — Runs Playwright E2E and responsive overflow tests (`tests/e2e/ui-kit.spec.ts`) across 375px, 390px, 768px, 1366px, and 1920px viewports.
- `.\scripts\verify.ps1` — Full end-to-end verification pipeline.
