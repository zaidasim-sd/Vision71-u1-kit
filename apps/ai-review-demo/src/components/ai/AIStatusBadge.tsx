import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Pencil,
  XCircle,
} from "lucide-react";
import { cn } from "@vision71/ui";
import type { AIReviewStatus } from "./types";

export interface AIStatusBadgeProps {
  status: AIReviewStatus;
  className?: string;
}

const STATUS_CONFIG: Record<
  AIReviewStatus,
  { classes: string; icon: React.ComponentType<{ className?: string }> }
> = {
  "Awaiting Review": {
    classes: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300",
    icon: Clock,
  },
  Accepted: {
    classes: "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300",
    icon: CheckCircle2,
  },
  Edited: {
    classes: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-300",
    icon: Pencil,
  },
  Rejected: {
    classes: "border-red-200 bg-red-50 text-red-800 dark:border-red-800/60 dark:bg-red-950/40 dark:text-red-300",
    icon: XCircle,
  },
  "AI Unavailable": {
    classes: "border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300",
    icon: AlertCircle,
  },
  Processing: {
    classes: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-300",
    icon: Loader2,
  },
};

/**
 * Displays the current review status of an AI suggestion with icon + label.
 */
export function AIStatusBadge({ status, className }: AIStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        config.classes,
        className
      )}
    >
      <Icon
        className={cn("size-3.5 shrink-0", status === "Processing" && "animate-spin")}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  );
}
