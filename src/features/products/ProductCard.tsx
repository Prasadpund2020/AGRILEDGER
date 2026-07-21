import { Package } from "lucide-react";
import { motion } from "motion/react";
import { formatRupees } from "../../lib/format";
import type { Product } from "../../types/domain";
import { CategoryBadge } from "./CategoryBadge";
import { StockLevelBar } from "./StockLevelBar";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-xl bg-muted p-2.5 text-muted-foreground">
          <Package size={18} />
        </span>
        <CategoryBadge category={product.category} />
      </div>
      <h2 className="mt-3 truncate font-display text-sm font-semibold" title={product.name}>
        {product.name}
      </h2>
      <p className="mt-1 font-mono text-lg font-bold">{formatRupees(product.price)}</p>
      <div className="mt-4">
        <StockLevelBar stock={product.stock} threshold={product.threshold} unit={product.unit} />
      </div>
    </motion.article>
  );
}
