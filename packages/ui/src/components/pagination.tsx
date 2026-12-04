import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface PaginationProps {
  /** Current 1-based page number */
  page: number;
  /** Total number of pages */
  totalPages: number;
  /** Called when page changes */
  onPageChange: (page: number) => void;
  /** Optional total item count for summary text */
  totalItems?: number;
  /** Current page size */
  pageSize?: number;
  /** Optional page size options */
  pageSizeOptions?: number[];
  /** Called when page size changes */
  onPageSizeChange?: (size: number) => void;
  className?: string;
}

/**
 * Accessible pagination bar with page buttons and optional page-size selector.
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  pageSizeOptions = [5, 10, 20, 50],
  onPageSizeChange,
  className,
}: PaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <span>
          Page <strong className="font-medium text-foreground">{page}</strong> of{" "}
          <strong className="font-medium text-foreground">{safeTotalPages}</strong>
          {typeof totalItems === "number" && (
            <span className="ml-1.5">({totalItems} total)</span>
          )}
        </span>
        {onPageSizeChange && typeof pageSize === "number" && (
          <label className="inline-flex items-center gap-1.5">
            <span className="sr-only sm:not-sr-only">Rows:</span>
            <select
              aria-label="Rows per page"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-8 rounded-[var(--radius-md)] border border-input bg-background px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          aria-label="Previous page"
          leftIcon={<ChevronLeft className="size-4" />}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(safeTotalPages, page + 1))}
          disabled={page >= safeTotalPages}
          aria-label="Next page"
          rightIcon={<ChevronRight className="size-4" />}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
