import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Search, Inbox } from "lucide-react";
import { cn } from "../lib/utils";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { Skeleton } from "./skeleton";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Button } from "./button";
import { Pagination } from "./pagination";

export type SortDirection = "asc" | "desc" | null;

export interface DataTableColumn<TData> {
  /** Unique column identifier */
  id: string;
  /** Column header label */
  header: string;
  /** Property key to read value from row */
  accessorKey?: keyof TData;
  /** Custom accessor function */
  accessorFn?: (row: TData) => string | number | boolean | null | undefined;
  /** Custom cell renderer */
  cell?: (row: TData) => React.ReactNode;
  /** Enables sorting on this column */
  sortable?: boolean;
  /** Text alignment */
  align?: "left" | "center" | "right";
  /** Optional header/cell className */
  className?: string;
}

export interface DataTableProps<TData> {
  /** Array of row records */
  data: TData[];
  /** Column definitions */
  columns: DataTableColumn<TData>[];
  /** Unique row key extractor */
  getRowId: (row: TData) => string;
  /** Enables global search input */
  searchable?: boolean;
  /** Search input placeholder */
  searchPlaceholder?: string;
  /** Initial page size */
  defaultPageSize?: number;
  /** Page size options */
  pageSizeOptions?: number[];
  /** Shows loading skeleton */
  loading?: boolean;
  /** Error message to display */
  error?: string | null;
  /** Retry callback when error is shown */
  onRetry?: () => void;
  /** Empty state title */
  emptyTitle?: string;
  /** Empty state description */
  emptyDescription?: string;
  /** Enables row selection checkboxes */
  selectable?: boolean;
  /** Controlled selected row IDs */
  selectedRowIds?: string[];
  /** Called when selection changes */
  onSelectionChange?: (ids: string[]) => void;
  /** Optional toolbar actions rendered on the right */
  toolbarActions?: React.ReactNode;
  /** Optional className */
  className?: string;
}

/**
 * Reusable client-side DataTable with sorting, global search, pagination,
 * row selection, loading skeletons, empty state, and error handling.
 */
export function DataTable<TData>({
  data,
  columns,
  getRowId,
  searchable = true,
  searchPlaceholder = "Search records...",
  defaultPageSize = 5,
  pageSizeOptions = [5, 10, 20, 50],
  loading = false,
  error = null,
  onRetry,
  emptyTitle = "No records found",
  emptyDescription = "Try adjusting your search or filters.",
  selectable = false,
  selectedRowIds = [],
  onSelectionChange,
  toolbarActions,
  className,
}: DataTableProps<TData>) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortColumnId, setSortColumnId] = React.useState<string | null>(null);
  const [sortDirection, setSortDirection] = React.useState<SortDirection>(null);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(defaultPageSize);

  const getCellValue = React.useCallback(
    (row: TData, col: DataTableColumn<TData>) => {
      if (col.accessorFn) return col.accessorFn(row);
      if (col.accessorKey) return row[col.accessorKey];
      return undefined;
    },
    []
  );

  // Filter by global search
  const filteredData = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) =>
      columns.some((col) => {
        const val = getCellValue(row, col);
        return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
      })
    );
  }, [data, columns, searchQuery, getCellValue]);

  // Sort filtered data
  const sortedData = React.useMemo(() => {
    if (!sortColumnId || !sortDirection) return filteredData;
    const col = columns.find((c) => c.id === sortColumnId);
    if (!col) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aVal = getCellValue(a, col);
      const bVal = getCellValue(b, col);
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
      return sortDirection === "asc" ? cmp : -cmp;
    });
  }, [filteredData, columns, sortColumnId, sortDirection, getCellValue]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedData = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  React.useEffect(() => {
    setPage(1);
  }, [searchQuery, pageSize]);

  const handleSort = (colId: string) => {
    if (sortColumnId !== colId) {
      setSortColumnId(colId);
      setSortDirection("asc");
    } else if (sortDirection === "asc") {
      setSortDirection("desc");
    } else {
      setSortColumnId(null);
      setSortDirection(null);
    }
  };

  const pageRowIds = paginatedData.map(getRowId);
  const allPageSelected =
    pageRowIds.length > 0 && pageRowIds.every((id) => selectedRowIds.includes(id));

  const toggleAllOnPage = (checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      const merged = Array.from(new Set([...selectedRowIds, ...pageRowIds]));
      onSelectionChange(merged);
    } else {
      onSelectionChange(selectedRowIds.filter((id) => !pageRowIds.includes(id)));
    }
  };

  const toggleRow = (id: string, checked: boolean) => {
    if (!onSelectionChange) return;
    if (checked) {
      onSelectionChange([...selectedRowIds, id]);
    } else {
      onSelectionChange(selectedRowIds.filter((item) => item !== id));
    }
  };

  return (
    <div className={cn("flex min-w-0 max-w-full flex-col gap-4", className)}>
      {(searchable || toolbarActions) && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {searchable ? (
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="pl-9"
              />
            </div>
          ) : (
            <div />
          )}
          {toolbarActions && (
            <div className="flex items-center gap-2">{toolbarActions}</div>
          )}
        </div>
      )}

      {error ? (
        <Alert variant="destructive" role="alert">
          <AlertTitle>Unable to load data</AlertTitle>
          <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span>{error}</span>
            {onRetry && (
              <Button variant="outline" size="sm" onClick={onRetry}>
                Retry
              </Button>
            )}
          </AlertDescription>
        </Alert>
      ) : (
        <div className="w-full max-w-full overflow-x-auto rounded-[var(--radius-lg)] border border-border bg-card">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-border bg-surface text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <tr>
                {selectable && (
                  <th className="w-10 px-4 py-3">
                    <Checkbox
                      aria-label="Select all rows on current page"
                      checked={allPageSelected}
                      onCheckedChange={(checked) => toggleAllOnPage(Boolean(checked))}
                    />
                  </th>
                )}
                {columns.map((col) => {
                  const isSorted = sortColumnId === col.id;
                  const ariaSort = isSorted
                    ? sortDirection === "asc"
                      ? "ascending"
                      : "descending"
                    : "none";

                  return (
                    <th
                      key={col.id}
                      scope="col"
                      aria-sort={col.sortable ? ariaSort : undefined}
                      className={cn(
                        "px-4 py-3 whitespace-nowrap",
                        col.align === "right" && "text-right",
                        col.align === "center" && "text-center",
                        col.className
                      )}
                    >
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => handleSort(col.id)}
                          className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-sm)]"
                        >
                          <span>{col.header}</span>
                          {isSorted && sortDirection === "asc" ? (
                            <ArrowUp className="size-3.5" aria-hidden="true" />
                          ) : isSorted && sortDirection === "desc" ? (
                            <ArrowDown className="size-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowUpDown className="size-3.5 opacity-50" aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array.from({ length: pageSize }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`}>
                    {selectable && (
                      <td className="px-4 py-3">
                        <Skeleton className="size-4" />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={col.id} className="px-4 py-3">
                        <Skeleton className="h-4 w-full max-w-[160px]" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="px-4 py-12 text-center"
                  >
                    <div className="mx-auto flex max-w-sm flex-col items-center gap-2 text-muted-foreground">
                      <Inbox className="size-8 opacity-50" aria-hidden="true" />
                      <p className="text-sm font-medium text-foreground">
                        {emptyTitle}
                      </p>
                      <p className="text-xs">{emptyDescription}</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedData.map((row) => {
                  const rowId = getRowId(row);
                  const isSelected = selectedRowIds.includes(rowId);
                  return (
                    <tr
                      key={rowId}
                      data-state={isSelected ? "selected" : undefined}
                      className="transition-colors hover:bg-surface/70 data-[state=selected]:bg-accent/50"
                    >
                      {selectable && (
                        <td className="px-4 py-3">
                          <Checkbox
                            aria-label={`Select row ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              toggleRow(rowId, Boolean(checked))
                            }
                          />
                        </td>
                      )}
                      {columns.map((col) => (
                        <td
                          key={col.id}
                          className={cn(
                            "px-4 py-3 text-foreground",
                            col.align === "right" && "text-right",
                            col.align === "center" && "text-center",
                            col.className
                          )}
                        >
                          {col.cell
                            ? col.cell(row)
                            : String(getCellValue(row, col) ?? "")}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {!error && !loading && sortedData.length > 0 && (
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          totalItems={sortedData.length}
          pageSize={pageSize}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={setPageSize}
        />
      )}
    </div>
  );
}
