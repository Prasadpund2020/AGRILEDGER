import { AlertTriangle, ChevronRight, CreditCard, ShoppingBag, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MetricCard } from "../../components/dashboard/MetricCard";
import { PaymentBadge } from "../../components/shared/StatusBadge";
import { dashboardRepository } from "../../services/repositories";

const metricIcons = [ShoppingBag, CreditCard, Users, AlertTriangle];
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="font-display text-base font-semibold">{title}</h2>
      {action && (
        <button className="inline-flex items-center text-xs font-semibold text-primary hover:underline">
          {action}
          <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function SalesChart() {
  const weeklySales = dashboardRepository.getWeeklySales();
  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-5 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-semibold">Sales this week</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">Daily revenue and credit sales</p>
        </div>
        <div className="flex items-center gap-3">
          <LegendDot color="#2E7D32" label="Sales" />
          <LegendDot color="#F59E0B" label="Credit" />
        </div>
      </div>
      <div className="mt-4 h-52 sm:h-64" aria-label="Weekly sales and credit chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklySales} margin={{ left: -15, right: 5 }}>
            <defs>
              <linearGradient id="sales-fill" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#2E7D32" stopOpacity=".24" />
                <stop offset="1" stopColor="#2E7D32" stopOpacity="0" />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(0,0,0,.06)" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `₹${value / 1000}k`}
              width={45}
            />
            <Tooltip formatter={(value) => rupees.format(Number(value))} />
            <Area type="monotone" dataKey="sales" name="Sales" stroke="#2E7D32" fill="url(#sales-fill)" strokeWidth={2.5} />
            <Area type="monotone" dataKey="credit" name="Credit" stroke="#F59E0B" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function TransactionsPanel() {
  const transactions = dashboardRepository.getTransactions();
  return (
    <section className="rounded-2xl border border-border bg-card lg:col-span-2">
      <div className="border-b border-border px-4 py-4 sm:px-5">
        <SectionTitle title="Recent transactions" action="View all" />
      </div>
      <ul className="divide-y divide-border">
        {transactions.map((transaction) => (
          <li key={transaction.id} className="flex items-center gap-3 px-4 py-4 sm:px-5">
            <span className="hidden rounded-lg bg-emerald-50 p-2 text-primary min-[400px]:block">
              <ShoppingBag size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{transaction.farmer}</p>
              <p className="truncate text-xs text-muted-foreground">{transaction.product}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm font-semibold">{rupees.format(transaction.amount)}</p>
              <PaymentBadge status={transaction.status} />
            </div>
            <time className="hidden w-14 text-right text-xs text-muted-foreground md:block">
              {transaction.time}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}

function StockPanel() {
  const lowStockItems = dashboardRepository.getLowStock();
  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <SectionTitle title="Low stock" action="Inventory" />
      <div className="space-y-4">
        {lowStockItems.map((item) => {
          const percentage = Math.min((item.stock / item.threshold) * 100, 100);
          const critical = percentage < 55;
          return (
            <div key={item.name}>
              <div className="mb-1.5 flex justify-between gap-2 text-xs">
                <span className="truncate font-medium">{item.name}</span>
                <span className={critical ? "font-mono text-red-600" : "font-mono text-amber-600"}>
                  {item.stock} {item.unit}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={critical ? "h-full rounded-full bg-red-500" : "h-full rounded-full bg-amber-500"}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function QuickActionsPanel() {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <SectionTitle title="Next actions" />
      <div className="grid gap-2">
        <button className="rounded-xl bg-primary px-4 py-3 text-left text-sm font-semibold text-primary-foreground transition hover:opacity-90 active:scale-[0.99]">
          Record a new sale
        </button>
        <button className="rounded-xl border border-border px-4 py-3 text-left text-sm font-semibold transition hover:bg-muted">
          Add a farmer
        </button>
        <button className="rounded-xl border border-border px-4 py-3 text-left text-sm font-semibold transition hover:bg-muted">
          Record payment
        </button>
      </div>
    </section>
  );
}

export function DashboardPage() {
  const metrics = dashboardRepository.getMetrics();
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <section className="mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-emerald-800 p-5 text-white sm:p-6">
        <p className="text-xs font-semibold text-emerald-100 sm:text-sm">KHARIF 2025 · WEEK 28</p>
        <h1 className="mt-2 font-display text-xl font-bold sm:text-2xl">
          Your farm network is growing steadily.
        </h1>
        <p className="mt-2 max-w-xl text-sm text-emerald-50">
          Track sales, outstanding credit, and inventory decisions from one reliable workspace.
        </p>
      </section>

      <section aria-label="Key business metrics" className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} icon={metricIcons[index]} index={index} />
        ))}
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-3">
        <SalesChart />
        <StockPanel />
        <TransactionsPanel />
        <QuickActionsPanel />
      </section>
    </main>
  );
}
