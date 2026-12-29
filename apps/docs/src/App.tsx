import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  ConfirmationDialog,
  DataTable,
  type DataTableColumn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FormField,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Switch,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from "@vision71/ui";
import { Menu, Moon, Sun, X, Sparkles, Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import { CodeBlock } from "./components/CodeBlock";

type NavSection =
  | "overview"
  | "getting-started"
  | "installation"
  | "tokens"
  | "components"
  | "forms"
  | "data-display"
  | "overlays"
  | "notifications"
  | "accessibility"
  | "integration"
  | "component-mapping"
  | "changelog";

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "overview", label: "1. Overview" },
  { id: "getting-started", label: "2. Getting Started" },
  { id: "installation", label: "3. Installation" },
  { id: "tokens", label: "4. Design Tokens" },
  { id: "components", label: "5. Components (Buttons & Cards)" },
  { id: "forms", label: "6. Forms & Validation" },
  { id: "data-display", label: "7. Data Display & Table" },
  { id: "overlays", label: "8. Overlays & Dialogs" },
  { id: "notifications", label: "9. Notifications" },
  { id: "accessibility", label: "10. Accessibility" },
  { id: "integration", label: "11. Integration" },
  { id: "component-mapping", label: "12. Project Component Mapping" },
  { id: "changelog", label: "13. Changelog" },
];

interface SampleRecord {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "Active" | "Pending" | "Inactive";
  projects: number;
}

const SAMPLE_RECORDS: SampleRecord[] = [
  { id: "1", name: "Amina Al-Mansoor", role: "Principal Architect", department: "Engineering", status: "Active", projects: 12 },
  { id: "2", name: "Tariq Al-Sayed", role: "Product Designer", department: "Design", status: "Active", projects: 8 },
  { id: "3", name: "Layla Haddad", role: "QA Lead", department: "Quality", status: "Pending", projects: 5 },
  { id: "4", name: "Omar Farooq", role: "Frontend Engineer", department: "Engineering", status: "Active", projects: 9 },
  { id: "5", name: "Nadia Karim", role: "Solutions Consultant", department: "Delivery", status: "Inactive", projects: 3 },
  { id: "6", name: "Zaid Rahman", role: "Engineering Manager", department: "Engineering", status: "Active", projects: 14 },
  { id: "7", name: "Hana Youssef", role: "Accessibility Specialist", department: "Design", status: "Active", projects: 7 },
];

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid work email"),
  role: z.string().min(1, "Please select a role"),
  notes: z.string().optional(),
  agree: z.boolean().refine((v) => v === true, "You must accept the terms"),
});

type FormValues = z.infer<typeof formSchema>;

export function App() {
  const [active, setActive] = React.useState<NavSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [dark, setDark] = React.useState(false);

  // Interactive Button states
  const [btnVariant, setBtnVariant] = React.useState<
    "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"
  >("primary");
  const [btnSize, setBtnSize] = React.useState<"sm" | "default" | "lg">("default");
  const [btnLoading, setBtnLoading] = React.useState(false);

  // Interactive Table states
  const [tableLoading, setTableLoading] = React.useState(false);
  const [tableEmpty, setTableEmpty] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  // Overlays
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [confirmLoading, setConfirmLoading] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      role: "",
      notes: "",
      agree: false,
    },
  });

  const onSubmit = (values: FormValues) => {
    toast.success(`Form submitted for ${values.fullName}`);
  };

  const columns: DataTableColumn<SampleRecord>[] = [
    { id: "name", header: "Name", accessorKey: "name", sortable: true },
    { id: "role", header: "Role", accessorKey: "role", sortable: true },
    { id: "department", header: "Department", accessorKey: "department", sortable: true },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      sortable: true,
      cell: (row) => (
        <Badge
          variant={
            row.status === "Active"
              ? "success"
              : row.status === "Pending"
              ? "warning"
              : "secondary"
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      id: "projects",
      header: "Projects",
      accessorKey: "projects",
      sortable: true,
      align: "right",
    },
  ];

  const handleConfirmDelete = () => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      setConfirmOpen(false);
      toast.success("Action confirmed and executed.");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMobileMenuOpen((o) => !o)}
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <span className="inline-flex size-7 items-center justify-center rounded-[var(--radius-md)] bg-primary text-xs font-bold text-primary-foreground">
                V71
              </span>
              <span className="font-semibold tracking-tight">Vision71 UI Kit</span>
              <Badge variant="outline" className="hidden sm:inline-flex">
                v1.0.0
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              aria-label="Toggle theme"
              onClick={() => setDark((d) => !d)}
              leftIcon={dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            >
              <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-6 sm:px-6">
        {/* Sidebar Navigation */}
        <aside
          aria-label="Documentation navigation"
          className={`${
            mobileMenuOpen ? "fixed inset-y-14 left-0 z-30 block w-64 border-r border-border bg-card p-4 overflow-y-auto" : "hidden"
          } lg:sticky lg:top-20 lg:block lg:h-[calc(100vh-6rem)] lg:w-60 lg:shrink-0 lg:overflow-y-auto`}
        >
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-[var(--radius-md)] px-3 py-2 text-left text-sm transition-colors ${
                  active === item.id
                    ? "bg-primary font-medium text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 space-y-8 pb-16">
          {active === "overview" && (
            <section className="space-y-6">
              <div className="space-y-2">
                <Badge variant="info">Design System v1.0.0</Badge>
                <h1 className="text-3xl font-bold tracking-tight">Vision71 UI Kit</h1>
                <p className="max-w-2xl text-muted-foreground">
                  A reusable, accessible, TypeScript-first React 19 component library built with
                  Tailwind CSS 4 and Radix UI primitives for Vision71 Technologies applications.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>20+ Public Exports</CardTitle>
                    <CardDescription>Buttons, forms, DataTable, dialogs, toasts, and feedback primitives.</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Tailwind CSS 4 Tokens</CardTitle>
                    <CardDescription>Centralized OKLCH CSS variables with light and dark theme support.</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Accessible by Default</CardTitle>
                    <CardDescription>Keyboard navigation, focus rings, ARIA attributes, and axe-core verified.</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </section>
          )}

          {active === "getting-started" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Getting Started</h1>
              <p className="text-muted-foreground">
                Import components directly from <code>@vision71/ui</code> and include the stylesheet once in your app entry.
              </p>
              <CodeBlock
                code={`import "@vision71/ui/styles.css";\nimport { Button, Card, DataTable, Toaster } from "@vision71/ui";`}
              />
            </section>
          )}

          {active === "installation" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Installation</h1>
              <p className="text-muted-foreground">
                Install the package tarball or workspace dependency alongside React 19.
              </p>
              <CodeBlock code={`npm install @vision71/ui react react-dom`} />
              <p className="text-sm text-muted-foreground">
                In Tailwind CSS 4 applications, import <code>@vision71/ui/styles.css</code> in your main CSS file.
              </p>
            </section>
          )}

          {active === "tokens" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Design Tokens</h1>
              <p className="text-muted-foreground">
                All components consume semantic CSS variables defined in <code>styles.css</code>.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                {[
                  { name: "Primary", cls: "bg-primary text-primary-foreground" },
                  { name: "Secondary", cls: "bg-secondary text-secondary-foreground" },
                  { name: "Success", cls: "bg-success text-success-foreground" },
                  { name: "Warning", cls: "bg-warning text-warning-foreground" },
                  { name: "Destructive", cls: "bg-destructive text-destructive-foreground" },
                  { name: "Info", cls: "bg-info text-info-foreground" },
                  { name: "Surface", cls: "bg-surface text-foreground border border-border" },
                  { name: "Muted", cls: "bg-muted text-muted-foreground" },
                ].map((token) => (
                  <div
                    key={token.name}
                    className={`rounded-[var(--radius-md)] p-4 text-sm font-medium ${token.cls}`}
                  >
                    {token.name}
                  </div>
                ))}
              </div>
            </section>
          )}

          {active === "components" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Buttons & Cards</h1>
                <p className="text-muted-foreground">
                  Interactive button variants, sizes, loading states, and composable cards.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Interactive Button Playground</CardTitle>
                  <CardDescription>Switch variant, size, and loading state.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {(["primary", "secondary", "outline", "ghost", "destructive", "link"] as const).map(
                      (v) => (
                        <Button
                          key={v}
                          size="sm"
                          variant={btnVariant === v ? "primary" : "outline"}
                          onClick={() => setBtnVariant(v)}
                        >
                          {v}
                        </Button>
                      )
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {(["sm", "default", "lg"] as const).map((s) => (
                      <Button
                        key={s}
                        size="sm"
                        variant={btnSize === s ? "secondary" : "ghost"}
                        onClick={() => setBtnSize(s)}
                      >
                        Size: {s}
                      </Button>
                    ))}
                    <Button
                      size="sm"
                      variant={btnLoading ? "secondary" : "outline"}
                      onClick={() => setBtnLoading((l) => !l)}
                    >
                      Toggle Loading
                    </Button>
                  </div>
                  <Separator />
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Button
                      variant={btnVariant}
                      size={btnSize}
                      loading={btnLoading}
                      loadingText="Saving..."
                      leftIcon={<Sparkles className="size-4" />}
                    >
                      Action Button
                    </Button>
                    <Button variant={btnVariant} size={btnSize} disabled>
                      Disabled
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" size="icon" aria-label="Information">
                          <Info className="size-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Icon button with Tooltip</TooltipContent>
                    </Tooltip>
                  </div>
                </CardContent>
                <CardFooter>
                  <CodeBlock
                    code={`<Button variant="${btnVariant}" size="${btnSize}"${btnLoading ? " loading" : ""}>Action Button</Button>`}
                  />
                </CardFooter>
              </Card>
            </section>
          )}

          {active === "forms" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Forms & Validation</h1>
                <p className="text-muted-foreground">
                  React Hook Form + Zod validation with Input, Select, Textarea, Checkbox, RadioGroup, and Switch.
                </p>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Validated Form Example</CardTitle>
                  <CardDescription>Submit empty to see accessible validation errors.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-w-lg" noValidate>
                    <FormField
                      label="Full Name"
                      htmlFor="doc-fullName"
                      required
                      error={form.formState.errors.fullName?.message}
                    >
                      <Input
                        id="doc-fullName"
                        placeholder="e.g. Amina Al-Mansoor"
                        error={Boolean(form.formState.errors.fullName)}
                        {...form.register("fullName")}
                      />
                    </FormField>

                    <FormField
                      label="Work Email"
                      htmlFor="doc-email"
                      required
                      error={form.formState.errors.email?.message}
                    >
                      <Input
                        id="doc-email"
                        type="email"
                        placeholder="amina@vision71.com"
                        error={Boolean(form.formState.errors.email)}
                        {...form.register("email")}
                      />
                    </FormField>

                    <FormField
                      label="Role"
                      htmlFor="doc-role"
                      required
                      error={form.formState.errors.role?.message}
                    >
                      <Select
                        value={form.watch("role")}
                        onValueChange={(val) => form.setValue("role", val, { shouldValidate: true })}
                      >
                        <SelectTrigger id="doc-role" error={Boolean(form.formState.errors.role)}>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="engineer">Engineer</SelectItem>
                          <SelectItem value="designer">Designer</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormField>

                    <FormField label="Notes" htmlFor="doc-notes" optional>
                      <Textarea id="doc-notes" placeholder="Optional project notes..." {...form.register("notes")} />
                    </FormField>

                    <div className="flex items-center gap-3">
                      <Switch id="doc-notifications" defaultChecked />
                      <Label htmlFor="doc-notifications">Enable email updates</Label>
                    </div>

                    <RadioGroup defaultValue="standard" className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="standard" id="r-std" />
                        <Label htmlFor="r-std">Standard</Label>
                      </div>
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="priority" id="r-pri" />
                        <Label htmlFor="r-pri">Priority</Label>
                      </div>
                    </RadioGroup>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="doc-agree"
                          checked={form.watch("agree")}
                          onCheckedChange={(c) =>
                            form.setValue("agree", Boolean(c), { shouldValidate: true })
                          }
                        />
                        <Label htmlFor="doc-agree">I accept the Vision71 usage terms</Label>
                      </div>
                      {form.formState.errors.agree && (
                        <p role="alert" className="text-xs font-medium text-destructive">
                          {form.formState.errors.agree.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit">Submit Form</Button>
                  </form>
                </CardContent>
              </Card>
            </section>
          )}

          {active === "data-display" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">DataTable & Feedback</h1>
                <p className="text-muted-foreground">
                  Client-side sorting, global search, pagination, row selection, loading skeletons, and empty states.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={tableLoading ? "primary" : "outline"}
                  onClick={() => setTableLoading((l) => !l)}
                >
                  {tableLoading ? "Hide Loading" : "Simulate Loading"}
                </Button>
                <Button
                  size="sm"
                  variant={tableEmpty ? "primary" : "outline"}
                  onClick={() => setTableEmpty((e) => !e)}
                >
                  {tableEmpty ? "Show Data" : "Simulate Empty"}
                </Button>
              </div>
              <DataTable
                data={tableEmpty ? [] : SAMPLE_RECORDS}
                columns={columns}
                getRowId={(r) => r.id}
                loading={tableLoading}
                selectable
                selectedRowIds={selectedIds}
                onSelectionChange={setSelectedIds}
                defaultPageSize={5}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Alert variant="info">
                  <Info />
                  <AlertTitle>Client-side DataTable</AlertTitle>
                  <AlertDescription>
                    Sorting, search, and pagination run in-memory on the provided <code>data</code> array.
                  </AlertDescription>
                </Alert>
                <div className="space-y-2 rounded-[var(--radius-lg)] border border-border p-4">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            </section>
          )}

          {active === "overlays" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Overlays & Dialogs</h1>
                <p className="text-muted-foreground">
                  Accessible Dialog and ConfirmationDialog with Escape key support and focus restoration.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="primary">Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Project Settings</DialogTitle>
                      <DialogDescription>
                        Update workspace configuration. Press Escape or click Close to dismiss.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-2">
                      <FormField label="Workspace Name" htmlFor="dlg-ws">
                        <Input id="dlg-ws" defaultValue="Vision71 Core" />
                      </FormField>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button
                        onClick={() => {
                          setDialogOpen(false);
                          toast.success("Settings saved");
                        }}
                      >
                        Save Changes
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
                  Open Confirmation Dialog
                </Button>
              </div>

              <ConfirmationDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Delete record?"
                description="This action cannot be undone. The record will be permanently removed."
                confirmText="Delete"
                cancelText="Cancel"
                variant="destructive"
                loading={confirmLoading}
                onConfirm={handleConfirmDelete}
              />
            </section>
          )}

          {active === "notifications" && (
            <section className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
                <p className="text-muted-foreground">
                  Powered by Sonner with Vision71 styling for success, error, warning, info, and loading states.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="primary"
                  leftIcon={<CheckCircle2 className="size-4" />}
                  onClick={() => toast.success("Customer profile saved successfully.")}
                >
                  Success Toast
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => toast.error("Failed to sync with server.")}
                >
                  Error Toast
                </Button>
                <Button
                  variant="outline"
                  leftIcon={<AlertTriangle className="size-4" />}
                  onClick={() => toast.warning("API rate limit approaching 80%.")}
                >
                  Warning Toast
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => toast.info("New version 1.0.0 is available.")}
                >
                  Info Toast
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    const id = toast.loading("Processing export...");
                    setTimeout(() => toast.success("Export ready", { id }), 1200);
                  }}
                >
                  Loading Toast
                </Button>
              </div>
            </section>
          )}

          {active === "accessibility" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Accessibility</h1>
              <p className="text-muted-foreground">
                Built on Radix UI primitives with semantic HTML, keyboard navigation, visible focus rings,
                and automated <code>axe-core</code> verification in Vitest.
              </p>
            </section>
          )}

          {active === "integration" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Integration</h1>
              <p className="text-muted-foreground">
                See <code>apps/integration-demo</code> for a complete Customer Management Dashboard
                consuming the packed <code>@vision71/ui</code> tarball.
              </p>
            </section>
          )}

          {active === "component-mapping" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Existing Project Component Mapping</h1>
              <p className="text-muted-foreground">
                Mapping of repeated frontend patterns across Vision71 projects to <code>@vision71/ui</code> exports.
              </p>
              <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-border bg-card">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-surface text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3">Project</th>
                      <th className="px-4 py-3">Existing Repeated Pattern</th>
                      <th className="px-4 py-3">UI Kit Replacement</th>
                      <th className="px-4 py-3">Reuse Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-medium">EZOrder</td>
                      <td className="px-4 py-3">Button variants, form inputs, modal confirmations</td>
                      <td className="px-4 py-3 font-mono text-xs">Button, Input, Label, FormField, Dialog, ConfirmationDialog</td>
                      <td className="px-4 py-3">Consistent sizing/states and accessible modal focus management</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Lead71</td>
                      <td className="px-4 py-3">Lead tables, dropdowns, badges, AI review</td>
                      <td className="px-4 py-3 font-mono text-xs">DataTable, Pagination, Select, Badge, AISuggestionCard</td>
                      <td className="px-4 py-3">Eliminates custom table sorting/pagination and standardizes AI review</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">Atlanta</td>
                      <td className="px-4 py-3">Non-italic typography, cards, alerts, toasts</td>
                      <td className="px-4 py-3 font-mono text-xs">Card, Alert, Toaster, toast</td>
                      <td className="px-4 py-3">Unified design tokens and non-italic enterprise typography</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">NOVA</td>
                      <td className="px-4 py-3">Selection controls, switches, tooltips, skeletons</td>
                      <td className="px-4 py-3 font-mono text-xs">Select, Checkbox, RadioGroup, Switch, Tooltip, Skeleton</td>
                      <td className="px-4 py-3">Keyboard-accessible Radix primitives and consistent loading states</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium">All Projects (Gap)</td>
                      <td className="px-4 py-3">Calendar &amp; date-picker interfaces</td>
                      <td className="px-4 py-3 text-amber-700 dark:text-amber-300">Not yet in @vision71/ui v1.0.0</td>
                      <td className="px-4 py-3">Planned for future release</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {active === "changelog" && (
            <section className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Changelog</h1>
              <Card>
                <CardHeader>
                  <CardTitle>v1.0.0 — Initial Release</CardTitle>
                  <CardDescription>
                    Complete component library, design tokens, documentation portal, integration demo, and automated test suite.
                  </CardDescription>
                </CardHeader>
              </Card>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
