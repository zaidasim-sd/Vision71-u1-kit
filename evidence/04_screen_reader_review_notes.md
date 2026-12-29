# Screen-Reader Accessibility Review Notes

- **Operating System:** Windows
- **Screen Reader Status:** **NVDA is not installed** on this machine (`C:\Program Files (x86)\NVDA\nvda.exe` and `C:\Program Files\NVDA\nvda.exe` not found).
- **Honest Disclosure:** A live NVDA screen-reader pass could not be executed in this environment. Supplementary automated `axe-core` checks (`tests/a11y/accessibility.test.tsx`) and Playwright keyboard/ARIA semantic checks were executed instead.

## Components Reviewed (Semantic & Keyboard Verification)

### 1. Form (`FormField`, `Input`, `Label`, `Select`, `Checkbox`)
- `Label` associates with inputs via `htmlFor` / `id`.
- Required fields render an accessible label with visual `*` (`aria-hidden="true"`).
- Validation errors render with `role="alert"` and `aria-invalid="true"` on invalid inputs.
- **Limitation:** Live screen-reader announcement timing of `role="alert"` in NVDA requires manual verification on a machine with NVDA installed.

### 2. Dialog (`Dialog`, `ConfirmationDialog`)
- Uses Radix UI `Dialog` / `AlertDialog` primitives (`role="dialog"` / `role="alertdialog"`).
- `DialogTitle` and `DialogDescription` provide `aria-labelledby` and `aria-describedby`.
- Verified via Vitest & Playwright: **Escape** closes the dialog, focus moves into the dialog on open, and focus returns to the trigger on close.

### 3. DataTable (`DataTable`, `Pagination`)
- Uses semantic `<table>`, `<thead>`, `<tbody>`, `<th scope="col">`, and `aria-sort="ascending" | "descending" | "none"` on sortable headers.
- Sort buttons, search input (`type="search"`), row checkboxes, and pagination buttons are all keyboard-reachable via `Tab` and `Enter`/`Space`.

## Next Step
Run a manual NVDA + Chrome/Edge pass on `apps/docs` (`http://localhost:5173`) and `apps/integration-demo` (`http://localhost:5174`) on a workstation with NVDA installed.
