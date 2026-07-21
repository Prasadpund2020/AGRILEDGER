import { formatRupees } from "../../lib/format";
import type { MonthlySummary } from "../../types/domain";

export function ReportHighlights({ data }: { data: MonthlySummary[] }) {
  const totalRevenue = data.reduce((sum, month) => sum + month.revenue, 0);
  const totalCredit = data.reduce((sum, month) => sum + month.credit, 0);
  const best = data.reduce((top, month) => (month.revenue > top.revenue ? month : top), data[0]);
  const creditShare = Math.round((totalCredit / totalRevenue) * 100);

  const cards = [
    { label: "6-month revenue", value: formatRupees(totalRevenue) },
    { label: "Credit extended", value: formatRupees(totalCredit) },
    { label: "Credit share", value: `${creditShare}%` },
    { label: "Best month", value: best.month },
  ];

  return (
    <section aria-label="Report highlights" className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <p className="text-xs text-muted-foreground">{card.label}</p>
          <p className="mt-1 truncate font-mono text-base font-bold sm:text-xl">{card.value}</p>
        </div>
      ))}
    </section>
  );
}
