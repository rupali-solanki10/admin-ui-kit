import { useMemo, useState, useCallback } from "react";
import { Card } from "../lib/Card";
import DataTable, { Column } from "../lib/DataTable";
import { StatusBadge } from "../lib/StatusBadge";
import SearchInput from "../lib/SearchInput";
import { Invoice, MOCK_INVOICES } from "./mockData";
import styles from "./Dashboard.module.css";

const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

const filterInvoices = (
  invoices: Invoice[],
  searchQuery: string,
): Invoice[] => {
  const query = searchQuery.trim().toLowerCase();
  if (!query) return invoices;

  return invoices.filter(
    (invoice) =>
      invoice.vendor.toLowerCase().includes(query) ||
      invoice.id.toLowerCase().includes(query),
  );
};

export default function Dashboard() {
  const [query, setQuery] = useState("");

  const filteredInvoices = useMemo(
    () => filterInvoices(MOCK_INVOICES, query),
    [query],
  );

  const handleRowClick = useCallback((invoice: Invoice) => {
    alert(`Clicked ${invoice.id}`);
  }, []);

  const columns: Column<Invoice>[] = useMemo(
    () => [
      { key: "id", header: "Invoice", sortable: true },
      { key: "vendor", header: "Vendor", sortable: true },
      {
        key: "amount",
        header: "Amount",
        sortable: true,
        render: (invoice) => formatCurrency(invoice.amount),
      },
      { key: "dueDate", header: "Due", sortable: true },
      {
        key: "status",
        header: "Status",
        render: (invoice) => <StatusBadge status={invoice.status} />,
      },
    ],
    [],
  );

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h2 className={styles.title}>Invoices</h2>
        <div className={styles.searchWrapper}>
          <SearchInput
            placeholder="Search vendor or invoice"
            onChange={setQuery}
          />
        </div>
      </div>

      <Card>
        <DataTable
          columns={columns}
          rows={filteredInvoices}
          emptyMessage="No invoices match"
          onRowClick={handleRowClick}
        />
      </Card>
    </div>
  );
}
