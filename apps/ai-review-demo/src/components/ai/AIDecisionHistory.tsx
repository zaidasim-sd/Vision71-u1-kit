import * as React from "react";
import { Badge, Button, DataTable, type DataTableColumn } from "@vision71/ui";
import { AIStatusBadge } from "./AIStatusBadge";
import type { AIDecisionRecord, AIUserAction } from "./types";

export interface AIDecisionHistoryProps {
  records: AIDecisionRecord[];
}

/**
 * Interactive session-based decision history table with action filtering.
 */
export function AIDecisionHistory({ records }: AIDecisionHistoryProps) {
  const [filter, setFilter] = React.useState<"All" | AIUserAction>("All");

  const filtered = React.useMemo(() => {
    if (filter === "All") return records;
    return records.filter((r) => r.action === filter);
  }, [records, filter]);

  const columns: DataTableColumn<AIDecisionRecord>[] = [
    { id: "scenario", header: "Scenario", accessorKey: "scenario", sortable: true },
    { id: "subject", header: "Record / Field", accessorKey: "subject", sortable: true },
    { id: "originalSuggestion", header: "AI Suggestion", accessorKey: "originalSuggestion" },
    { id: "finalValue", header: "Final Value", accessorKey: "finalValue" },
    {
      id: "origin",
      header: "Origin",
      accessorKey: "origin",
      cell: (row) => (
        <Badge variant={row.origin === "AI" ? "info" : "secondary"}>
          {row.origin}
        </Badge>
      ),
    },
    {
      id: "status",
      header: "Final Status",
      accessorKey: "status",
      sortable: true,
      cell: (row) => <AIStatusBadge status={row.status} />,
    },
    { id: "timestamp", header: "Timestamp", accessorKey: "timestamp", sortable: true },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter decision history">
        {(["All", "Accepted", "Edited", "Rejected"] as const).map((tab) => (
          <Button
            key={tab}
            size="sm"
            variant={filter === tab ? "primary" : "outline"}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </Button>
        ))}
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowId={(r) => r.id}
        searchPlaceholder="Search decision history..."
        defaultPageSize={5}
        emptyTitle="No matching decisions"
        emptyDescription="Review a suggestion in any scenario to record a decision."
      />
    </div>
  );
}
