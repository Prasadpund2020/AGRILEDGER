import { Building2, Phone } from "lucide-react";
import { motion } from "motion/react";
import { formatRupees } from "../../lib/format";
import type { Supplier } from "../../types/domain";
import { CategoryBadge } from "../products/CategoryBadge";

export function SupplierCard({ supplier, index }: { supplier: Supplier; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
            <Building2 size={18} />
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-display text-sm font-semibold" title={supplier.company}>
              {supplier.company}
            </h2>
            <p className="truncate text-xs text-muted-foreground">{supplier.name}</p>
          </div>
        </div>
        <CategoryBadge category={supplier.category} />
      </div>

      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-xs">
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Payable</dt>
          <dd className="font-mono font-semibold">{formatRupees(supplier.payable)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted-foreground">Last order</dt>
          <dd className="font-medium">{supplier.lastOrder}</dd>
        </div>
      </dl>

      <a
        href={`tel:${supplier.phone.replace(/\s/g, "")}`}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
      >
        <Phone size={13} />
        {supplier.phone}
      </a>
    </motion.article>
  );
}
