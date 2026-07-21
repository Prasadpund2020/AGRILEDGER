import { Package, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "../../components/shared/EmptyState";
import { PageHeader } from "../../components/shared/PageHeader";
import { productsRepository } from "../../services/repositories";
import type { ProductCategory } from "../../types/domain";
import { ProductCard } from "./ProductCard";

const categories: Array<ProductCategory | "All"> = ["All", "Fertilizer", "Seeds", "Pesticide", "Equipment"];

export function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "All">("All");

  const visibleProducts = useMemo(
    () =>
      productsRepository
        .list()
        .filter(
          (product) =>
            (category === "All" || product.category === category) &&
            product.name.toLowerCase().includes(query.toLowerCase()),
        ),
    [category, query],
  );

  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-6">
      <PageHeader
        eyebrow="Catalog"
        title="Products"
        description="Prices, categories, and live stock levels for every item you sell."
        actionLabel="Add product"
        actionIcon={Plus}
      />

      <section
        aria-label="Product filters"
        className="mb-5 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center"
      >
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Search product name"
          />
        </label>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? "rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground"
                  : "rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-muted"
              }
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {visibleProducts.length ? (
        <section className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </section>
      ) : (
        <EmptyState icon={Package} title="No products found" description="Try a different name or category filter." />
      )}
    </main>
  );
}
