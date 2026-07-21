import { CreditCard, IndianRupee } from "lucide-react";
import type { Column } from "../../components/shared/DataTable";
import { DataTable } from "../../components/shared/DataTable";
import { EmptyState } from "../../components/shared/EmptyState";
import { PageHeader } from "../../components/shared/PageHeader";
import { formatRupees } from "../../lib/format";
import { creditRepository } from "../../services/repositories";
import type { CreditEntry } from "../../types/domain";
import { CreditUtilizationBar } from "./CreditUtilizationBar";

const columns: Column<CreditEntry>[] = [
  {
    key: "farmer",
    header: "Farmer",
    render: (entry) => (
      <div>
        <p className="font-semibold">{entry.farmer}</p>
        <p className="text-xs text-muted-foreground">{entry.village}</p>
      </div>
    ),
  },
  {
    key: "outstanding",
    header: "Outstanding",
    align: "right",
    render: (entry) => (
      <span className={`font-mono font-semibold ${entry.overdue ? "text-red-600" : ""}`}>
        {formatRupees(entry.outstanding)}
      </span>
    ),
  },
  {
    key: "utilization",
    header: "Utilization",
    hideBelow: "sm",
    render: (entry) => (
      <CreditUtilizationBar used={entry.outstanding} limit={entry.creditLimit} overdue={entry.overdue} />
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (entry) =>
      entry.overdue ? (
        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700">Overdue</span>
      ) : (
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">On track</span>
      ),
  },
  {
    key: "lastPayment",
    header: "Last payment",
    hideBelow: "md",
    render: (entry) => <span className="text-muted-foreground">{entry.lastPayment}</span>,
  },
];

function LedgerSummary({ entries }: { entries: CreditEntry[] }) {
  const totalOutstanding = entries.reduce((sum, entry) => sum + entry.outstanding, 0);
  const overdueTotal = entries.filter((entry) => entry.overdue).reduce((sum, entry) => sum + entry.outstanding, 0);

  return (
    <section aria-label="Credit summary" className="mb-5 grid grid-cols-2 gap-3 sm:gap-4">
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">Total outstanding</p>
        <p className="mt-1 truncate font-mono text-base font-bold sm:text-xl">{formatRupees(totalOutstanding)}</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">Overdue amount</p>
        <p className="mt-1 truncate font-mono text-base font-bold text-red-600 sm:text-xl">{formatRupees(overdueTotal)}</p>
      </div>
    </section>
  );
}

export function CreditLedgerPage() {
  const entries = creditRepository.list();

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Operations"
        title="Credit Ledger"
        description="Outstanding balances, limits, and repayment activity per farmer."
        actionLabel="Record payment"
        actionIcon={IndianRupee}
      />
      <LedgerSummary entries={entries} />
      {entries.length ? (
        <DataTable columns={columns} rows={entries} rowKey={(entry) => entry.id} caption="Farmer credit ledger" />
      ) : (
        <EmptyState icon={CreditCard} title="No credit entries" description="Credit sales will appear here automatically." />
      )}
    </main>
  );
}
