# Existing Project Component Mapping

## Source Code Availability Note
Only `vision71-enterprise-platform` and `vision71-ui-kit` are present locally in `D:\New Vision website\`. Source repositories for **EZOrder**, **Lead71**, **Atlanta**, and **NOVA** are not available on this machine. The mapping below reflects verified `@vision71/ui` exports and the recurring patterns identified in the project brief without inventing unverified source code details.

## Component Mapping Table

| Project | Existing Repeated Component / Pattern | UI Kit Replacement (`@vision71/ui`) | Reuse Benefit |
|---|---|---|---|
| **EZOrder** | Repeated button styles, sizes, and loading states; form inputs & labels; modal confirmations | `Button`, `Input`, `Label`, `FormField`, `Dialog`, `ConfirmationDialog` | Eliminates per-page button/input styling and standardizes accessible modal focus & confirmation flows. |
| **Lead71** | Contact classification & lead tables; dropdowns/selects; status badges; AI review patterns | `DataTable`, `Pagination`, `Select`, `Badge`, `AISuggestionCard`, `AIReviewActions`, `AIReviewField` | Replaces custom table sorting/pagination and provides consistent human-in-the-loop AI review controls. |
| **Atlanta** | Non-italic typography, cards, alerts, form controls, and toast notifications | `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Alert`, `Toaster` / `toast` | Enforces consistent non-italic typography, spacing tokens, and unified notification feedback. |
| **NOVA** | Selection controls, switches, checkboxes, tooltips, and loading skeletons | `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Tooltip`, `Skeleton` | Standardizes keyboard-accessible Radix primitives and loading states across views. |
| **All Projects (Gap)** | Calendar and date-picker interfaces | **Not yet included in `@vision71/ui` v1.0.0** | Identified gap: a dedicated `Calendar` / `DatePicker` component should be added in a future minor release. |
