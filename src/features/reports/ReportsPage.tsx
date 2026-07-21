import { Download } from "lucide-react";
import { PageHeader } from "../../components/shared/PageHeader";
import { reportsRepository } from "../../services/repositories";
import { MonthlyRevenueChart } from "./MonthlyRevenueChart";
import { ReportHighlights } from "./ReportHighlights";

export function ReportsPage() {
  const summaries = reportsRepository.getMonthlySummaries();

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Overview"
        title="Reports"
        description="Business performance across revenue, credit exposure, and seasonality."
        actionLabel="Export"
        actionIcon={Download}
      />
      <ReportHighlights data={summaries} />
      <MonthlyRevenueChart data={summaries} />
    </main>
  );
}
