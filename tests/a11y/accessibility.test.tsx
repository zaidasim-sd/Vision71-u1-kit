import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DataTable,
  FormField,
  Input,
} from "../../packages/ui/src";

describe("@vision71/ui Accessibility (axe-core)", () => {
  it("Button has no axe violations", async () => {
    const { container } = render(
      <div>
        <Button variant="primary">Primary Action</Button>
        <Button variant="outline" disabled>
          Disabled Action
        </Button>
      </div>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("FormField + Input has no axe violations", async () => {
    const { container } = render(
      <FormField
        label="Work Email"
        htmlFor="a11y-email"
        description="We will never share your email."
        required
      >
        <Input id="a11y-email" type="email" placeholder="name@vision71.com" />
      </FormField>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("Card and Alert have no axe violations", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="info">
            <AlertTitle>Operational</AlertTitle>
            <AlertDescription>All services are running normally.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("DataTable has no axe violations", async () => {
    const { container } = render(
      <DataTable
        data={[{ id: "1", name: "Amina", role: "Architect" }]}
        columns={[
          { id: "name", header: "Name", accessorKey: "name", sortable: true },
          { id: "role", header: "Role", accessorKey: "role", sortable: true },
        ]}
        getRowId={(r) => r.id}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
