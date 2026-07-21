import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatRupees } from "../../lib/format";
import type { MonthlySummary } from "../../types/domain";

export function MonthlyRevenueChart({ data }: { data: MonthlySummary[] }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h2 className="font-display text-base font-semibold">Revenue vs credit · last 6 months</h2>
      <p className="mt-0.5 text-xs text-muted-foreground">Monthly totals across all sales</p>
      <div className="mt-4 h-64 sm:h-72" aria-label="Monthly revenue and credit chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -5, right: 5 }}>
            <CartesianGrid vertical={false} stroke="rgba(0,0,0,.06)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `₹${value / 100000}L`}
              width={45}
            />
            <Tooltip formatter={(value) => formatRupees(Number(value))} cursor={{ fill: "rgba(0,0,0,0.04)" }} />
            <Bar dataKey="revenue" name="Revenue" fill="#2E7D32" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Bar dataKey="credit" name="Credit" fill="#F59E0B" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
