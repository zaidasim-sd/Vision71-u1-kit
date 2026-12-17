import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import {
  AIDecisionHistory,
  AIReviewActions,
  AIReviewField,
  AISlowResponseState,
  AIStatusBadge,
  AISuggestionCard,
  AIUnavailableState,
} from "../../apps/ai-review-demo/src/components/ai";

describe("AI Review Components", () => {
  it("renders all 6 AIStatusBadge states", () => {
    const statuses = [
      "Awaiting Review",
      "Accepted",
      "Edited",
      "Rejected",
      "AI Unavailable",
      "Processing",
    ] as const;
    render(
      <div>
        {statuses.map((s) => (
          <AIStatusBadge key={s} status={s} />
        ))}
      </div>
    );
    for (const s of statuses) {
      expect(screen.getByText(s)).toBeInTheDocument();
    }
  });

  it("triggers Accept, Edit, and Reject callbacks in AIReviewActions", async () => {
    const user = userEvent.setup();
    const onAccept = vi.fn();
    const onEdit = vi.fn();
    const onReject = vi.fn();

    render(
      <AIReviewActions onAccept={onAccept} onEdit={onEdit} onReject={onReject} />
    );

    await user.click(screen.getByRole("button", { name: "Accept Suggestion" }));
    await user.click(screen.getByRole("button", { name: "Edit Suggestion" }));
    await user.click(screen.getByRole("button", { name: "Reject Suggestion" }));

    expect(onAccept).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onReject).toHaveBeenCalledTimes(1);
  });

  it("distinguishes AI-suggested vs human-edited values in AIReviewField", () => {
    render(
      <AIReviewField
        label="Category"
        aiValue="Potential Buyer"
        humanValue="Existing Customer"
        status="edited"
      />
    );
    expect(screen.getByText("Edited by user")).toBeInTheDocument();
    expect(screen.getByText("Existing Customer")).toBeInTheDocument();
    expect(screen.getByText("Potential Buyer")).toBeInTheDocument();
  });

  it("renders AIUnavailableState and AISlowResponseState with manual alternatives", async () => {
    const user = userEvent.setup();
    const onManual = vi.fn();
    const onRetry = vi.fn();

    const { rerender } = render(
      <AIUnavailableState onManualEntry={onManual} onRetry={onRetry} />
    );
    await user.click(screen.getByRole("button", { name: "Enter Manually" }));
    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(onManual).toHaveBeenCalledTimes(1);
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(<AISlowResponseState onManualEntry={onManual} />);
    expect(screen.getByRole("button", { name: "Continue Manually" })).toBeInTheDocument();
  });

  it("filters AIDecisionHistory by action", async () => {
    const user = userEvent.setup();
    render(
      <AIDecisionHistory
        records={[
          {
            id: "1",
            scenario: "Contact Classification",
            subject: "Ahmed Khan",
            originalSuggestion: "Potential Buyer",
            finalValue: "Potential Buyer",
            suggestionOrigin: "AI",
            decisionMaker: "Human",
            decision: "Accepted",
            timestamp: "2026-12-17 09:42",
            status: "Accepted",
          },
          {
            id: "2",
            scenario: "Contact Classification",
            subject: "Bilal Raza",
            originalSuggestion: "Supplier",
            finalValue: "Not applied",
            suggestionOrigin: "AI",
            decisionMaker: "Human",
            decision: "Rejected",
            timestamp: "2026-12-17 10:18",
            status: "Rejected",
          },
        ]}
      />
    );

    await user.click(screen.getByRole("button", { name: "Rejected" }));
    expect(screen.getByText("Bilal Raza")).toBeInTheDocument();
    expect(screen.getByText("AI")).toBeInTheDocument();
    expect(screen.getByText("Human")).toBeInTheDocument();
    expect(screen.queryByText("Ahmed Khan")).not.toBeInTheDocument();
  });

  it("passes axe-core accessibility checks on AISuggestionCard", async () => {
    const { container } = render(
      <AISuggestionCard
        title="AI Classification Suggestion"
        status="Awaiting Review"
        footer={
          <AIReviewActions
            onAccept={() => {}}
            onEdit={() => {}}
            onReject={() => {}}
          />
        }
      >
        <AIReviewField label="Category" aiValue="Potential Buyer" status="ai" />
      </AISuggestionCard>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
