import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmationDialog,
  DataTable,
  type DataTableColumn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FormField,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  toast,
} from "@vision71/ui";
import { Building2, Moon, Pencil, Plus, Sun, Trash2, Users } from "lucide-react";

interface Customer {
  id: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  status: "Active" | "Pending" | "Inactive";
}

const INITIAL_CUSTOMERS: Customer[] = [
  { id: "c-101", fullName: "Khalid Al-Noor", email: "khalid@noorcloud.io", company: "NoorCloud Systems", phone: "+971 50 442 1890", status: "Active" },
  { id: "c-102", fullName: "Sara Mansour", email: "sara@meridian.ae", company: "Meridian Logistics", phone: "+971 55 812 3301", status: "Active" },
  { id: "c-103", fullName: "David Chen", email: "d.chen@apexfintech.com", company: "Apex FinTech", phone: "+1 415 890 2214", status: "Pending" },
  { id: "c-104", fullName: "Fatima Zahra", email: "fatima@atlashealth.org", company: "Atlas Health", phone: "+971 52 774 9912", status: "Active" },
  { id: "c-105", fullName: "Marcus Vance", email: "mvance@vanguardretail.co", company: "Vanguard Retail", phone: "+44 20 7946 0192", status: "Inactive" },
  { id: "c-106", fullName: "Lina Haddad", email: "lina@cedarworks.dev", company: "CedarWorks", phone: "+961 3 551 820", status: "Active" },
];

const customerSchema = z.object({
  fullName: z.string().min(2, "Full name is required (min 2 characters)"),
  email: z.string().email("Enter a valid email address"),
  company: z.string().min(2, "Company name is required"),
  phone: z.string().min(6, "Enter a valid phone number"),
  status: z.enum(["Active", "Pending", "Inactive"]),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

export function App() {
  const [customers, setCustomers] = React.useState<Customer[]>(INITIAL_CUSTOMERS);
  const [dark, setDark] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Customer | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      status: "Active",
    },
  });

  const openAddDialog = () => {
    setEditingCustomer(null);
    form.reset({
      fullName: "",
      email: "",
      company: "",
      phone: "",
      status: "Active",
    });
    setFormOpen(true);
  };

  const openEditDialog = (customer: Customer) => {
    setEditingCustomer(customer);
    form.reset({
      fullName: customer.fullName,
      email: customer.email,
      company: customer.company,
      phone: customer.phone,
      status: customer.status,
    });
    setFormOpen(true);
  };

  const handleSaveCustomer = (values: CustomerFormValues) => {
    setSubmitting(true);
    setTimeout(() => {
      if (editingCustomer) {
        setCustomers((prev) =>
          prev.map((c) => (c.id === editingCustomer.id ? { ...c, ...values } : c))
        );
        toast.success(`Updated customer ${values.fullName}`);
      } else {
        const newCustomer: Customer = {
          id: `c-${Date.now().toString().slice(-4)}`,
          ...values,
        };
        setCustomers((prev) => [newCustomer, ...prev]);
        toast.success(`Added customer ${values.fullName}`);
      }
      setSubmitting(false);
      setFormOpen(false);
    }, 300);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setCustomers((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    toast.success(`Removed ${deleteTarget.fullName}`);
    setDeleteTarget(null);
  };

  const activeCount = customers.filter((c) => c.status === "Active").length;
  const pendingCount = customers.filter((c) => c.status === "Pending").length;

  const columns: DataTableColumn<Customer>[] = [
    { id: "fullName", header: "Customer", accessorKey: "fullName", sortable: true },
    { id: "email", header: "Email", accessorKey: "email", sortable: true },
    { id: "company", header: "Company", accessorKey: "company", sortable: true },
    { id: "phone", header: "Phone", accessorKey: "phone" },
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
      id: "actions",
      header: "Actions",
      align: "right",
      cell: (row) => (
        <div className="inline-flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Edit ${row.fullName}`}
            onClick={() => openEditDialog(row)}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Delete ${row.fullName}`}
            onClick={() => setDeleteTarget(row)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Building2 className="size-5 text-primary" aria-hidden="true" />
            <span className="font-semibold tracking-tight">Vision71 CRM</span>
            <Badge variant="outline" className="hidden sm:inline-flex">
              @vision71/ui v1.0.0
            </Badge>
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
            <Button
              size="sm"
              leftIcon={<Plus className="size-4" />}
              onClick={openAddDialog}
            >
              Add Customer
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Customers</CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Users className="size-5 text-muted-foreground" aria-hidden="true" />
                {customers.length}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Active Accounts</CardDescription>
              <CardTitle className="text-2xl text-success">{activeCount}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Pending Onboarding</CardDescription>
              <CardTitle className="text-2xl text-warning">{pendingCount}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Customer Table */}
        <Card className="min-w-0">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Customer Directory</CardTitle>
              <CardDescription>
                Manage enterprise accounts, onboarding status, and contact details.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLoading((l) => !l)}
              >
                {loading ? "Stop Loading" : "Simulate Loading"}
              </Button>
              {customers.length > 0 ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCustomers([])}
                >
                  Clear All
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCustomers(INITIAL_CUSTOMERS)}
                >
                  Restore Sample Data
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="min-w-0">
            <DataTable
              data={customers}
              columns={columns}
              getRowId={(c) => c.id}
              loading={loading}
              searchPlaceholder="Search customers..."
              emptyTitle="No customers yet"
              emptyDescription="Add a new customer or restore sample data."
              defaultPageSize={5}
            />
          </CardContent>
        </Card>
      </main>

      {/* Add / Edit Customer Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCustomer ? "Edit Customer" : "Add Customer"}
            </DialogTitle>
            <DialogDescription>
              Enter customer details below. Fields marked with * are required.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(handleSaveCustomer)} className="space-y-4" noValidate>
            <FormField
              label="Full Name"
              htmlFor="cust-name"
              required
              error={form.formState.errors.fullName?.message}
            >
              <Input
                id="cust-name"
                placeholder="Khalid Al-Noor"
                error={Boolean(form.formState.errors.fullName)}
                {...form.register("fullName")}
              />
            </FormField>

            <FormField
              label="Email"
              htmlFor="cust-email"
              required
              error={form.formState.errors.email?.message}
            >
              <Input
                id="cust-email"
                type="email"
                placeholder="khalid@company.com"
                error={Boolean(form.formState.errors.email)}
                {...form.register("email")}
              />
            </FormField>

            <FormField
              label="Company"
              htmlFor="cust-company"
              required
              error={form.formState.errors.company?.message}
            >
              <Input
                id="cust-company"
                placeholder="NoorCloud Systems"
                error={Boolean(form.formState.errors.company)}
                {...form.register("company")}
              />
            </FormField>

            <FormField
              label="Phone"
              htmlFor="cust-phone"
              required
              error={form.formState.errors.phone?.message}
            >
              <Input
                id="cust-phone"
                placeholder="+971 50 442 1890"
                error={Boolean(form.formState.errors.phone)}
                {...form.register("phone")}
              />
            </FormField>

            <FormField
              label="Status"
              htmlFor="cust-status"
              required
              error={form.formState.errors.status?.message}
            >
              <Select
                value={form.watch("status")}
                onValueChange={(val) =>
                  form.setValue("status", val as CustomerFormValues["status"], {
                    shouldValidate: true,
                  })
                }
              >
                <SelectTrigger id="cust-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </FormField>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={submitting}>
                {editingCustomer ? "Save Changes" : "Create Customer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete customer?"
        description={
          deleteTarget
            ? `Are you sure you want to remove ${deleteTarget.fullName} (${deleteTarget.company})? This action cannot be undone.`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
