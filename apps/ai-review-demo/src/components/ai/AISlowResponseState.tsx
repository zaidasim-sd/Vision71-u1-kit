import { Loader2, Keyboard, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle, Button } from "@vision71/ui";

export interface AISlowResponseStateProps {
  title?: string;
  message?: string;
  onManualEntry: () => void;
  onCancel?: () => void;
}

/**
 * Handles slow AI responses without blocking the user or spinning indefinitely.
 */
export function AISlowResponseState({
  title = "Generating suggestion...",
  message = "Still working on your suggestion. You can wait or continue manually.",
  onManualEntry,
  onCancel,
}: AISlowResponseStateProps) {
  return (
    <Alert variant="info" role="status" className="space-y-3">
      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      <div className="space-y-3">
        <div>
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Keyboard className="size-4" />}
            onClick={onManualEntry}
          >
            Continue Manually
          </Button>
          {onCancel && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<X className="size-4" />}
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </Alert>
  );
}
