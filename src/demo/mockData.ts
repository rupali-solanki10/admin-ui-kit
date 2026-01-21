export type InvoiceStatus = "Pending" | "Complete" | "Error" | "Draft";

export type Invoice = {
    id: string;
    vendor: string;
    amount: number;
    dueDate: string;
    status: InvoiceStatus;
};

export const MOCK_INVOICES: Invoice[] = [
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
