import * as React from "react";
import { cn } from "../lib/utils";
import { Label } from "./label";

export interface FormFieldProps {
  /** Field label text */
  label?: string;
  /** Associates label with the input id */
  htmlFor?: string;
  /** Helper text displayed below the control */
  description?: string;
  /** Validation error message */
  error?: string;
  /** Shows required indicator on label */
  required?: boolean;
  /** Shows optional indicator on label */
  optional?: boolean;
  /** Optional className for wrapper */
  className?: string;
  children: React.ReactNode;
}

/**
 * FormField wraps a form control with consistent label, helper text, and error messaging.
 */
export function FormField({
  label,
  htmlFor,
  description,
  error,
  required,
  optional,
  className,
  children,
}: FormFieldProps) {
  const generatedId = React.useId();
  const fieldId = htmlFor ?? generatedId;
  const errorId = `${fieldId}-error`;
  const descriptionId = `${fieldId}-description`;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <Label htmlFor={fieldId} required={required} optional={optional}>
          {label}
        </Label>
      )}
      {children}
      {description && !error && (
        <p id={descriptionId} className="text-xs text-muted-foreground">
          {description}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
