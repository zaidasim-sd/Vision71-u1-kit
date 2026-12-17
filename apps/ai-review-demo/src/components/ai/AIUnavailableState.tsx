import { AlertCircle, RefreshCw, Keyboard } from "lucide-react";
import { Alert, AlertDescription, AlertTitle, Button } from "@vision71/ui";

export interface AIUnavailableStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onManualEntry: () => void;
}

/**
 * Honest, non-blocking failure state when AI suggestions are unavailable.
 */
export function AIUnavailableState({
  title = "AI suggestions unavailable",
  message = "AI suggestions are temporarily unavailable. You can continue by entering the information manually.",
  onRetry,
  onManualEntry,
}: AIUnavailableStateProps) {
  return (
    <Alert variant="warning" role="status" className="space-y-3">
      <AlertCircle className="size-4" aria-hidden="true" />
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
            Enter Manually
          </Button>
          {onRetry && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RefreshCw className="size-4" />}
              onClick={onRetry}
            >
              Retry
            </Button>
          )}
        </div>
      </div>
    </Alert>
  );
}
