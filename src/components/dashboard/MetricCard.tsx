import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { Metric } from "../../types/domain";

const toneStyles = {
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  blue: "bg-sky-50 text-sky-700",
  red: "bg-red-50 text-red-700",
};

export function MetricCard({ metric, icon: Icon, index }: { metric: Metric; icon: LucideIcon; index: number }) {
  const TrendIcon = metric.trend === "up" ? ArrowUpRight : metric.trend === "down" ? ArrowDownRight : Minus;
  return (
    <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
      className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-5 flex items-start justify-between">
        <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
        <span className={`rounded-xl p-2.5 ${toneStyles[metric.tone]}`}><Icon size={18} /></span>
      </div>
      <p className="font-mono text-2xl font-bold tracking-tight text-foreground">{metric.value}</p>
      <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><TrendIcon size={14} />{metric.detail}</p>
    </motion.article>
  );
}
