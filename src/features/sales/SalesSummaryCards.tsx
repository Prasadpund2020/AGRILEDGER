import { formatRupees } from "../../lib/format";
import type { Sale } from "../../types/domain";

export function SalesSummaryCards({ sales }: { sales: Sale[] }) {
  const total = sales.reduce((sum, sale) => sum + sale.total, 0);
  const creditTotal = sales
    .filter((sale) => sale.status !== "paid")
    .reduce((sum, sale) => sum + sale.total, 0);

  const cards = [
    { label: "Total sales", value: formatRupees(total) },
    { label: "On credit", value: formatRupees(creditTotal) },
    { label: "Invoices", value: String(sales.length) },
  ];

  return (
    <section aria-label="Sales summary" className="mb-5 grid grid-cols-3 gap-3 sm:gap-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <p className="text-xs text-muted-foreground">{card.label}</p>
          <p className="mt-1 truncate font-mono text-base font-bold sm:text-xl">{card.value}</p>
        </div>
      ))}
    </section>
  );
}
