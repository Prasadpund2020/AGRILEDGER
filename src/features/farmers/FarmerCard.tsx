import { MapPin, Phone, Sprout } from "lucide-react";
import { motion } from "motion/react";
import { FarmerStatusBadge } from "../../components/shared/StatusBadge";
import type { Farmer } from "../../types/domain";

export function FarmerCard({ farmer, index }: { farmer: Farmer; index: number }) {
  const creditPercentage = Math.round((farmer.creditUsed / farmer.creditLimit) * 100);
  return <motion.article initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
    className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
    <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-primary">{farmer.name.charAt(0)}</span>
      <div className="min-w-0"><h2 className="truncate font-display text-base font-semibold">{farmer.name}</h2><p className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin size={12} />{farmer.village}</p></div></div><FarmerStatusBadge status={farmer.status} /></div>
    <div className="mt-5 flex flex-wrap gap-1.5">{farmer.crops.map((crop) => <span key={crop} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-800"><Sprout size={11} />{crop}</span>)}</div>
    <div className="mt-5"><div className="mb-1.5 flex justify-between text-xs"><span className="text-muted-foreground">Credit used</span><span className="font-mono font-semibold">₹{farmer.creditUsed.toLocaleString("en-IN")} / ₹{farmer.creditLimit.toLocaleString("en-IN")}</span></div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={farmer.status === "overdue" ? "h-full rounded-full bg-red-500" : "h-full rounded-full bg-primary"} style={{ width: `${creditPercentage}%` }} /></div></div>
    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs"><p className="text-muted-foreground">Last: <span className="font-medium text-foreground">{farmer.lastPurchase}</span></p><a href={`tel:${farmer.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"><Phone size={13} />Call</a></div>
  </motion.article>;
}
