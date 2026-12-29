# Dependency Upgrade & npm Audit Report

## Upgraded Packages
| Package | Previous Version | New Version | Scope |
|---|---|---|---|
| `zod` | `^3.25.28` (`3.25.76` installed) | `^4.3.6` | `apps/docs`, `apps/integration-demo` |
| `vitest` | `^3.1.4` (`3.2.7` installed) | `^4.1.2` (`4.1.12` installed) | Root devDependencies |
| `jsdom` | `^26.1.0` | `^29.1.1` | Root devDependencies |

## Verification After Upgrade
- `npm run typecheck`: **Passed** (0 errors)
- `npm run lint`: **Passed** (0 errors)
- `npm test` (Vitest `4.1.12`): **Passed** (2 test files, 13/13 tests passed)
- `npm run build`: **Passed** (`@vision71/ui`, `@vision71/docs`, `@vision71/integration-demo`)

## npm Audit Summary
- **Previous:** 4 vulnerabilities (2 critical `tinypool`, 1 moderate `@vitest/mocker`, 1 high `zod`), then 2 high (`parse5` via `jsdom@26`).
- **Current (`evidence/05_npm_audit.json`):** **0 vulnerabilities** (`found 0 vulnerabilities`).
