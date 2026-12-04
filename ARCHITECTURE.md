# Architecture — Vision71 UI Kit v1.0.0

## Package Structure
- `packages/ui/src/styles.css`: Centralized OKLCH design tokens, light/dark theme variables, and Tailwind CSS 4 `@theme inline` mapping.
- `packages/ui/src/lib/utils.ts`: `cn()` utility combining `clsx` and `tailwind-merge`.
- `packages/ui/src/components/*`: Modular, single-responsibility React components.
- `packages/ui/src/index.ts`: Public entry point exporting all components and TypeScript types.

## Dependency Decisions
- **Peer Dependencies**: `react` and `react-dom` (`^19.0.0`) are externalized to prevent duplicate React instances.
- **Radix UI**: Used for complex interactive primitives (Dialog, AlertDialog, Select, Checkbox, RadioGroup, Switch, Tooltip) to guarantee keyboard navigation and ARIA semantics.
- **Framework Independence**: Zero dependency on Next.js, TanStack Start, or router-specific APIs.
