import React, { useMemo, useState } from "react";
import type { ReactNode } from "react";
import "./DataTable.css";

export type Column<T> = {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
};

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  rows,
  loading = false,
  emptyMessage = "No rows",
  onRowClick,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [dir, setDir] = useState<"asc" | "desc">("asc");

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (va == null && vb == null) return 0;
      if (va == null) return -1;
      if (vb == null) return 1;
      if (typeof va === "number" && typeof vb === "number") return va - vb;
      return String(va).localeCompare(String(vb));
    });
    if (dir === "desc") copy.reverse();
    return copy;
  }, [rows, sortKey, dir, columns]);

  const handleHeaderClick = (c: Column<T>) => {
    if (!c.sortable) return;
    if (sortKey === c.key) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(c.key);
      setDir("asc");
    }
  };

  const SortIndicator = ({ column }: { column: Column<T> }) => {
    if (!column.sortable) return null;

    const isActive = sortKey === column.key;

    return (
      <span
        className={
          isActive ? "sort-indicator-active" : "sort-indicator-inactive"
        }
      >
        {isActive ? (dir === "asc" ? "↑" : "↓") : "⇅"}
      </span>
    );
  };

  return (
    <div>
      {loading ? (
        <div className="ui-empty">Loading…</div>
      ) : sorted.length === 0 ? (
        <div className="ui-empty">{emptyMessage}</div>
      ) : (
        <table className="ui-table" role="table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  onClick={() => handleHeaderClick(c)}
                  className={c.sortable ? "sortable-header" : ""}
                >
                  <div className="header-content">
                    <span>{c.header}</span>
                    <SortIndicator column={c} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((r, idx) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(r)}
                className={onRowClick ? "clickable-row" : ""}
              >
                {columns.map((c) => (
                  <td key={c.key}>
                    {c.render ? c.render(r) : String(r[c.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataTable;
