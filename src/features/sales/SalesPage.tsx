import { Plus, ShoppingCart } from "lucide-react";
import type { Column } from "../../components/shared/DataTable";
import { DataTable } from "../../components/shared/DataTable";
import { EmptyState } from "../../components/shared/EmptyState";
import { PageHeader } from "../../components/shared/PageHeader";
import { PaymentBadge } from "../../components/shared/StatusBadge";
import { formatRupees } from "../../lib/format";
import { salesRepository } from "../../services/repositories";
import type { Sale } from "../../types/domain";
import { SalesSummaryCards } from "./SalesSummaryCards";

const columns: Column<Sale>[] = [
  { key: "id", header: "Invoice", hideBelow: "md", render: (sale) => <span className="font-mono text-xs text-muted-foreground">{sale.id}</span> },
  { key: "farmer", header: "Farmer", render: (sale) => <span className="font-semibold">{sale.farmer}</span> },
  { key: "items", header: "Items", hideBelow: "sm", render: (sale) => <span className="text-muted-foreground">{sale.items}</span> },
  { key: "total", header: "Amount", align: "right", render: (sale) => <span className="font-mono font-semibold">{formatRupees(sale.total)}</span> },
  { key: "status", header: "Status", render: (sale) => <PaymentBadge status={sale.status} /> },
  { key: "date", header: "Date", hideBelow: "lg", render: (sale) => <span className="text-muted-foreground">{sale.date}</span> },
];

export function SalesPage() {
  const sales = salesRepository.list();

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Operations"
        title="Sales"
        description="Every invoice with its payment status, ready for the day's reconciliation."
        actionLabel="New sale"
        actionIcon={Plus}
      />
      <SalesSummaryCards sales={sales} />
      {sales.length ? (
        <DataTable columns={columns} rows={sales} rowKey={(sale) => sale.id} caption="Sales invoices" />
      ) : (
        <EmptyState icon={ShoppingCart} title="No sales yet" description="Record your first sale to see it here." />
      )}
    </main>
  );
}
