import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Button,
  Input,
  Textarea,
  FormField,
  Checkbox,
  Switch,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  ConfirmationDialog,
  DataTable,
  type DataTableColumn,
  toast,
  Toaster,
} from "../../packages/ui/src";

interface TestRow {
  id: string;
  name: string;
  score: number;
}

const ROWS: TestRow[] = [
  { id: "1", name: "Alpha", score: 30 },
  { id: "2", name: "Beta", score: 10 },
  { id: "3", name: "Gamma", score: 20 },
  { id: "4", name: "Delta", score: 40 },
  { id: "5", name: "Epsilon", score: 50 },
  { id: "6", name: "Zeta", score: 60 },
];

const COLUMNS: DataTableColumn<TestRow>[] = [
  { id: "name", header: "Name", accessorKey: "name", sortable: true },
  { id: "score", header: "Score", accessorKey: "score", sortable: true },
];

describe("@vision71/ui Unit Tests", () => {
  it("renders Button variants, disabled and loading states", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Save
      </Button>
    );
    const btn = screen.getByRole("button", { name: "Save" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button variant="destructive" disabled onClick={onClick}>
        Delete
      </Button>
    );
    expect(screen.getByRole("button", { name: "Delete" })).toBeDisabled();

    rerender(
      <Button loading loadingText="Saving...">
        Save
      </Button>
    );
    const loadingBtn = screen.getByRole("button", { name: "Saving..." });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
  });

  it("handles Input value changes", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Full Name" placeholder="Enter name" />);
    const input = screen.getByLabelText("Full Name");
    await user.type(input, "Amina");
    expect(input).toHaveValue("Amina");
  });

  it("toggles Checkbox state", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Checkbox aria-label="Accept terms" onCheckedChange={onChange} />);
    const cb = screen.getByRole("checkbox", { name: "Accept terms" });
    await user.click(cb);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("opens and closes Dialog", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>Manage preferences</DialogDescription>
        </DialogContent>
      </Dialog>
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("triggers ConfirmationDialog confirm action", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <ConfirmationDialog
        open={true}
        onOpenChange={() => {}}
        title="Delete item?"
        description="Cannot be undone."
        confirmText="Delete"
        variant="destructive"
        onConfirm={onConfirm}
      />
    );
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it("DataTable supports search, sorting, pagination, empty and loading states", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <DataTable
        data={ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        defaultPageSize={5}
      />
    );

    // Pagination: page 1 has 5 rows, Zeta is on page 2
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.queryByText("Zeta")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByText("Zeta")).toBeInTheDocument();

    // Search
    const search = screen.getByRole("searchbox");
    await user.type(search, "Gamma");
    expect(screen.getByText("Gamma")).toBeInTheDocument();
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument();

    // Clear search & test sorting
    await user.clear(search);
    await user.click(screen.getByRole("button", { name: "Score" }));
    const firstRowCells = screen.getAllByRole("cell");
    expect(firstRowCells[0]).toHaveTextContent("Beta"); // score 10

    // Empty state
    rerender(
      <DataTable
        data={[]}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        emptyTitle="Nothing here"
      />
    );
    expect(screen.getByText("Nothing here")).toBeInTheDocument();

    // Loading state
    rerender(
      <DataTable
        data={ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        loading={true}
      />
    );
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument();
  });

  it("renders Toaster and triggers toast", () => {
    render(<Toaster />);
    expect(() => toast.success("Saved!")).not.toThrow();
  });

  it("handles Textarea, FormField error, and Switch toggle", async () => {
    const user = userEvent.setup();
    const onSwitch = vi.fn();
    render(
      <div>
        <FormField label="Bio" htmlFor="bio" error="Bio is required" required>
          <Textarea id="bio" error />
        </FormField>
        <Switch aria-label="Email alerts" onCheckedChange={onSwitch} />
      </div>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Bio is required");
    const textarea = screen.getByLabelText(/Bio/i);
    await user.type(textarea, "Frontend engineer");
    expect(textarea).toHaveValue("Frontend engineer");

    const sw = screen.getByRole("switch", { name: "Email alerts" });
    await user.click(sw);
    expect(onSwitch).toHaveBeenCalledWith(true);
  });

  it("closes Dialog on Escape key", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open Modal</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Modal Title</DialogTitle>
          <DialogDescription>Modal Body</DialogDescription>
        </DialogContent>
      </Dialog>
    );
    await user.click(screen.getByRole("button", { name: "Open Modal" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
