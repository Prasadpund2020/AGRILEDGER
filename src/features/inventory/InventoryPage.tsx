import { PackagePlus, Warehouse } from "lucide-react";
import type { Column } from "../../components/shared/DataTable";
import { DataTable } from "../../components/shared/DataTable";
import { EmptyState } from "../../components/shared/EmptyState";
import { PageHeader } from "../../components/shared/PageHeader";
import { productsRepository } from "../../services/repositories";
import type { Product } from "../../types/domain";
import { CategoryBadge } from "../products/CategoryBadge";
import { StockLevelBar } from "../products/StockLevelBar";

function stockStatus(product: Product): { label: string; className: string } {
  if (product.stock <= product.threshold * 0.55) return { label: "Critical", className: "bg-red-50 text-red-700" };
  if (product.stock <= product.threshold) return { label: "Low", className: "bg-amber-50 text-amber-700" };
  return { label: "Healthy", className: "bg-emerald-50 text-emerald-700" };
}

const columns: Column<Product>[] = [
  { key: "name", header: "Item", render: (product) => <span className="font-semibold">{product.name}</span> },
  { key: "category", header: "Category", hideBelow: "sm", render: (product) => <CategoryBadge category={product.category} /> },
  {
    key: "level",
    header: "Stock level",
    render: (product) => (
      <div className="min-w-36">
        <StockLevelBar stock={product.stock} threshold={product.threshold} unit={product.unit} />
      </div>
    ),
  },
  {
    key: "threshold",
    header: "Reorder at",
    align: "right",
    hideBelow: "md",
    render: (product) => (
      <span className="font-mono text-muted-foreground">
        {product.threshold} {product.unit}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (product) => {
      const status = stockStatus(product);
      return <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${status.className}`}>{status.label}</span>;
    },
  },
];

function RestockBanner({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <div className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <Warehouse size={18} className="shrink-0" />
      <p>
        <strong>{count}</strong> {count === 1 ? "item needs" : "items need"} restocking. Review the list below and raise
        purchase orders with your suppliers.
      </p>
    </div>
  );
}

export function InventoryPage() {
  const items = productsRepository.list();
  const lowCount = items.filter((product) => product.stock <= product.threshold).length;
  const sorted = [...items].sort((a, b) => a.stock / a.threshold - b.stock / b.threshold);

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Catalog & Supply"
        title="Inventory"
        description="Stock levels sorted by urgency, with reorder thresholds per item."
        actionLabel="Stock intake"
        actionIcon={PackagePlus}
      />
      <RestockBanner count={lowCount} />
      {sorted.length ? (
        <DataTable columns={columns} rows={sorted} rowKey={(product) => product.id} caption="Inventory stock levels" />
      ) : (
        <EmptyState icon={Warehouse} title="No inventory" description="Add products to start tracking stock." />
      )}
    </main>
  );
}
