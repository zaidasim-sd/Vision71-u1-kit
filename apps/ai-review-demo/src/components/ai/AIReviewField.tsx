import * as React from "react";
import { Sparkles, UserCheck, Pencil } from "lucide-react";
import { Input, Label, cn } from "@vision71/ui";

export interface AIReviewFieldProps {
  label: string;
  aiValue: string;
  humanValue?: string;
  isEditing?: boolean;
  status?: "ai" | "accepted" | "edited" | "manual";
  onChange?: (value: string) => void;
  inputId?: string;
  className?: string;
}

/**
 * Displays an individual AI-suggested field with clear origin labeling
 * and optional inline editing.
 */
export function AIReviewField({
  label,
  aiValue,
  humanValue,
  isEditing = false,
  status = "ai",
  onChange,
  inputId,
  className,
}: AIReviewFieldProps) {
  const generatedId = React.useId();
  const fieldId = inputId ?? generatedId;
  const displayValue = humanValue !== undefined ? humanValue : aiValue;

  return (
    <div
      className={cn(
        "rounded-[var(--radius-md)] border p-3 transition-colors",
        status === "ai" && "border-violet-200 bg-violet-50/50 dark:border-violet-800/50 dark:bg-violet-950/20",
        status === "accepted" && "border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/50 dark:bg-emerald-950/20",
        status === "edited" && "border-blue-200 bg-blue-50/40 dark:border-blue-800/50 dark:bg-blue-950/20",
        status === "manual" && "border-border bg-card",
        className
      )}
    >
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={fieldId} className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </Label>
        {status === "ai" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-medium text-violet-800 dark:bg-violet-900/50 dark:text-violet-200">
            <Sparkles className="size-3" aria-hidden="true" />
            Suggested by AI
          </span>
        )}
        {status === "accepted" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
            <UserCheck className="size-3" aria-hidden="true" />
            Reviewed and accepted
          </span>
        )}
        {status === "edited" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-medium text-blue-800 dark:bg-blue-900/50 dark:text-blue-200">
            <Pencil className="size-3" aria-hidden="true" />
            Edited by user
          </span>
        )}
        {status === "manual" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
            Entered Manually
          </span>
        )}
      </div>

      {isEditing ? (
        <Input
          id={fieldId}
          value={displayValue}
          onChange={(e) => onChange?.(e.target.value)}
        />
      ) : (
        <p className="text-sm font-medium text-foreground">{displayValue}</p>
      )}

      {status === "edited" && humanValue !== undefined && humanValue !== aiValue && (
        <p className="mt-1.5 text-xs text-muted-foreground">
          Original AI suggestion: <span className="line-through">{aiValue}</span>
        </p>
      )}
    </div>
  );
}
