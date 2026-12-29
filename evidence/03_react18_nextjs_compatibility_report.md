# React 18 & Next.js Compatibility Report

## Test Environment
- **Test App:** `apps/react18-compatibility-test` (`@vision71/react18-compatibility-test`)
- **React / React DOM:** `^18.3.1`
- **Next.js:** `^14.2.25`
- **TypeScript:** `^5.8.3`
- **UI Kit Package:** `file:../../dist-tarball/vision71-ui-1.0.0.tgz` (`@vision71/ui@1.0.0`)

## Command Executed
```powershell
cd apps/react18-compatibility-test
npm install
```
*(Executed without `--force` or `--legacy-peer-deps`.)*

## Actual Result: Incompatible (`ERESOLVE`)
`npm install` failed with:
```text
npm error code ERESOLVE
npm error ERESOLVE unable to resolve dependency tree
npm error Could not resolve dependency:
npm error peer react@"^19.0.0" from @vision71/ui@1.0.0
```

## Root Causes
1. **Peer Dependency Restriction:** `packages/ui/package.json` specifies `"react": "^19.0.0"` and `"react-dom": "^19.0.0"`.
2. **Tailwind CSS 4 Styling:** `packages/ui/src/styles.css` uses Tailwind CSS 4 directives (`@import "tailwindcss";`, `@custom-variant dark`, `@theme inline`), which are not supported by Tailwind CSS v3 setups common in React 18 / Next.js 14 projects.

## Minimum Supported Versions
- **React / React DOM:** `^19.0.0`
- **Next.js:** `15.x` (with React 19 support)
- **Tailwind CSS:** `^4.0.0`

## Recommendation for EZOrder (React 18)
Either upgrade EZOrder to React 19 + Tailwind CSS 4, or publish a dedicated React 18 compatibility branch/release of `@vision71/ui` with `react: "^18.0.0 || ^19.0.0"` peer dependencies.
