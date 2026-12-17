import { Check, Pencil, X } from "lucide-react";
import { Button, cn } from "@vision71/ui";

export interface AIReviewActionsProps {
  onAccept: () => void;
  onEdit: () => void;
  onReject: () => void;
  acceptLabel?: string;
  editLabel?: string;
  rejectLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

/**
 * Provides equally accessible Accept, Edit, and Reject actions for AI suggestions.
 * Never automatically approves suggestions.
 */
export function AIReviewActions({
  onAccept,
  onEdit,
  onReject,
  acceptLabel = "Accept Suggestion",
  editLabel = "Edit Suggestion",
  rejectLabel = "Reject Suggestion",
  disabled = false,
  loading = false,
  className,
}: AIReviewActionsProps) {
  return (
    <div
      role="group"
      aria-label="AI suggestion review actions"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      <Button
        variant="primary"
        size="sm"
        disabled={disabled || loading}
        loading={loading}
        leftIcon={<Check className="size-4" />}
        onClick={onAccept}
      >
        {acceptLabel}
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={disabled || loading}
        leftIcon={<Pencil className="size-4" />}
        onClick={onEdit}
      >
        {editLabel}
      </Button>
      <Button
        variant="destructive"
        size="sm"
        disabled={disabled || loading}
        leftIcon={<X className="size-4" />}
        onClick={onReject}
      >
        {rejectLabel}
      </Button>
    </div>
  );
}
