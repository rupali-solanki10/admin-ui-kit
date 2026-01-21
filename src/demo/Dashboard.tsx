import React, { useMemo, useState } from "react";
import { Card } from "../lib/Card";
import DataTable, { Column } from "../lib/DataTable";
import { StatusBadge } from "../lib/StatusBadge";
import SearchInput from "../lib/SearchInput";

type Invoice = {
  id: string;
  vendor: string;
  amount: number;
  dueDate: string;
  status: string;
};

const MOCK: Invoice[] = [
  {
    id: "INV-001",
    vendor: "Acme Co",
    amount: 1200,
    dueDate: "2026-01-25",
    status: "Pending",
  },
  {
    id: "INV-002",
    vendor: "Beta LLC",
    amount: 450,
    dueDate: "2026-02-01",
    status: "Complete",
  },
  {
    id: "INV-003",
    vendor: "Gamma Inc",
    amount: 980,
    dueDate: "2026-01-29",
    status: "Error",
  },
  {
    id: "INV-004",
    vendor: "Acme Co",
    amount: 300,
    dueDate: "2026-02-10",
    status: "Draft",
  },
];

export default function Dashboard() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK;
    return MOCK.filter(
      (r) =>
        r.vendor.toLowerCase().includes(q) || r.id.toLowerCase().includes(q),
    );
  }, [query]);

  const columns: Column<Invoice>[] = [
    { key: "id", header: "Invoice", sortable: true },
    { key: "vendor", header: "Vendor", sortable: true },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      render: (r) => `$${r.amount.toFixed(2)}`,
    },
    { key: "dueDate", header: "Due", sortable: true },
    {
      key: "status",
      header: "Status",
      render: (r) => <StatusBadge status={r.status} />,
    },
  ];

  return (
    <div style={{ marginTop: 16 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <h2 style={{ margin: 0 }}>Invoices</h2>
        <div style={{ width: 320 }}>
          <SearchInput
            placeholder="Search vendor or invoice"
            onChange={setQuery}
          />
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <Card>
          <DataTable
            columns={columns}
            rows={filtered}
            emptyMessage="No invoices match"
            onRowClick={(r) => alert(`Clicked ${r.id}`)}
          />
        </Card>
      </div>
    </div>
  );
}
