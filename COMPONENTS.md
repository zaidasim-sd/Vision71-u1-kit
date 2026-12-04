# Public Components — `@vision71/ui` v1.0.0

## Actions
- **Button**: Variants (`primary`, `secondary`, `outline`, `ghost`, `destructive`, `link`), sizes (`sm`, `default`, `lg`, `icon`), `loading`, `loadingText`, `leftIcon`, `rightIcon`, `asChild`.

## Form Controls
- **Input**: Text/email/search/etc. with `error` state, `disabled`, `readOnly`.
- **Textarea**: Multi-line input with `error` state.
- **Label**: Accessible label with `required` and `optional` indicators.
- **FormField**: Wrapper providing label, description, and `role="alert"` error message.
- **Select**: `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`.
- **Checkbox**, **RadioGroup** (`RadioGroupItem`), **Switch**.

## Cards & Layout
- **Card**: `Card` (`interactive` prop), `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **Separator**: Horizontal/vertical divider.

## Data Display
- **DataTable**: Generic client-side table with sorting, global search, pagination, page-size selector, row selection, loading skeletons, empty state, and error state with retry. *Limitation: Sorting, filtering, and pagination are client-side.*
- **Pagination**: Standalone pagination controls.
- **Badge**: `default`, `secondary`, `outline`, `success`, `warning`, `destructive`, `info`.
- **Alert**: `Alert`, `AlertTitle`, `AlertDescription`.
- **Skeleton**: Loading placeholder.

## Overlays & Notifications
- **Dialog**: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`.
- **ConfirmationDialog**: Destructive/default confirmation modal with `loading` state.
- **Tooltip**: `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`.
- **Toaster** & **toast**: Sonner-based notification system (`success`, `error`, `warning`, `info`, `loading`).
