# AI Review Reusable Components — API & Integration Guide

All 7 components are exported from `apps/ai-review-demo/src/components/ai/index.ts` with full TypeScript interfaces and zero coupling to demo-specific data.

## Exported Components & Types

1. **`AISuggestionCard`** (`AISuggestionCardProps`)
   - **Props:** `title`, `description?`, `status`, `aiLabel?`, `notice?`, `timestamp?`, `source?`, `loading?`, `error?`, `onRetry?`, `onManualEntry?`, `onCancelLoading?`, `footer?`, `children`, `className?`.
   - **Supported States:** `Awaiting Review`, `Accepted`, `Edited`, `Rejected`, `AI Unavailable`, `Processing`.

2. **`AIReviewField`** (`AIReviewFieldProps`)
   - **Props:** `label`, `aiValue`, `humanValue?`, `isEditing?`, `status?: "ai" | "accepted" | "edited" | "manual"`, `onChange?`, `inputId?`, `className?`.

3. **`AIReviewActions`** (`AIReviewActionsProps`)
   - **Props:** `onAccept`, `onEdit`, `onReject`, `acceptLabel?`, `editLabel?`, `rejectLabel?`, `disabled?`, `loading?`, `className?`.

4. **`AIStatusBadge`** (`AIStatusBadgeProps`)
   - **Props:** `status: AIReviewStatus`, `className?`.

5. **`AIUnavailableState`** (`AIUnavailableStateProps`)
   - **Props:** `title?`, `message?`, `onRetry?`, `onManualEntry`.

6. **`AISlowResponseState`** (`AISlowResponseStateProps`)
   - **Props:** `title?`, `message?`, `onManualEntry`, `onCancel?`.

7. **`AIDecisionHistory`** (`AIDecisionHistoryProps`, `AIDecisionRecord`, `AIReviewStatus`, `AIUserAction`)
   - **Props:** `records: AIDecisionRecord[]`.
   - Separates `suggestionOrigin` (`"AI" | "Human"`), `decisionMaker` (`"Human"`), and `decision` (`"Accepted" | "Edited" | "Rejected"`).

## Integration Example (Lead71 / Future Vision71 App)

```tsx
import {
  AISuggestionCard,
  AIReviewField,
  AIReviewActions,
} from "./components/ai";

export function LeadClassificationReview({ suggestion, onAccept, onEdit, onReject }) {
  return (
    <AISuggestionCard
      title="AI Classification Suggestion"
      status={suggestion.status}
      aiLabel="Suggested by AI"
      footer={
        <AIReviewActions
          onAccept={onAccept}
          onEdit={onEdit}
          onReject={onReject}
        />
      }
    >
      <AIReviewField
        label="Category"
        aiValue={suggestion.category}
        status="ai"
      />
    </AISuggestionCard>
  );
}
```
