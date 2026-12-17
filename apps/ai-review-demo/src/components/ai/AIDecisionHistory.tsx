import * as React from "react";
import { Badge, Button, DataTable, type DataTableColumn } from "@vision71/ui";
import { AIStatusBadge } from "./AIStatusBadge";
import type { AIDecisionRecord, AIUserAction } from "./types";

export interface AIDecisionHistoryProps {
  records: AIDecisionRecord[];
}

/**
 * Interactive session-based decision history table with separated
 * Suggestion Origin, Decision Maker, and Decision columns.
 */
export function AIDecisionHistory({ records }: AIDecisionHistoryProps) {
  const [filter, setFilter] = React.useState<"All" | AIUserAction>("All");

  const filtered = React.useMemo(() => {
    if (filter === "All") return records;
    return records.filter((r) => r.decision === filter);
  }, [records, filter]);

  const columns: DataTableColumn<AIDecisionRecord>[] = [
    { id: "scenario", header: "Scenario", accessorKey: "scenario", sortable: true },
    { id: "subject", header: "Record / Field", accessorKey: "subject", sortable: true },
    { id: "originalSuggestion", header: "AI Suggestion", accessorKey: "originalSuggestion" },
    { id: "finalValue", header: "Final Value", accessorKey: "finalValue" },
    {
      id: "suggestionOrigin",
      header: "Suggestion Origin",
      accessorKey: "suggestionOrigin",
      cell: (row) => (
        <Badge variant={row.suggestionOrigin === "AI" ? "info" : "secondary"}>
          {row.suggestionOrigin}
        </Badge>
      ),
    },
    {
      id: "decisionMaker",
      header: "Decision Maker",
      accessorKey: "decisionMaker",
      cell: (row) => <Badge variant="outline">{row.decisionMaker}</Badge>,
    },
    {
      id: "decision",
      header: "Decision",
      accessorKey: "decision",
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
