import type { ProductCategory } from "../../types/domain";

const categoryClasses: Record<ProductCategory, string> = {
  Fertilizer: "bg-emerald-50 text-emerald-700",
  Seeds: "bg-amber-50 text-amber-700",
  Pesticide: "bg-sky-50 text-sky-700",
  Equipment: "bg-purple-50 text-purple-700",
};

export function CategoryBadge({ category }: { category: ProductCategory }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${categoryClasses[category]}`}>
      {category}
    </span>
  );
}
