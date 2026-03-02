import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Search, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Product } from "../backend.d";
import { ProductCard } from "../components/ProductCard";
import { useGetProducts } from "../hooks/useQueries";

const CATEGORIES = [
  "All",
  "Household",
  "Personal Care",
  "Food & Grocery",
  "Office Supplies",
];

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
  initialCategory?: string;
}

export function ProductsPage({
  onAddToCart,
  onViewDetails,
  initialCategory,
}: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState(
    initialCategory || "All",
  );
  const [search, setSearch] = useState("");
  const { data: products, isLoading } = useGetProducts();

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = products;
    if (activeCategory !== "All") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [products, activeCategory, search]);

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-foreground mb-1">
          All Products
        </h1>
        <p className="text-muted-foreground text-sm">
          {products?.length ?? "…"} curated consumables, sourced from Amazon.
        </p>
      </motion.div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            data-ocid="products.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="pl-9 font-body"
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="font-heading font-semibold">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {CATEGORIES.map((cat) => (
          <button
            type="button"
            key={cat}
            data-ocid="products.category_tab"
            onClick={() => setActiveCategory(cat)}
            className={`
              font-heading font-semibold text-xs px-4 py-2 rounded-full border transition-all duration-200
              ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-xs"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no stable IDs
            <div key={i} className="rounded-xl overflow-hidden">
              <Skeleton className="aspect-[4/3] w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-2/3" />
                <Skeleton className="h-8 w-full mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          data-ocid="products.empty_state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 rounded-xl bg-secondary/40"
        >
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="font-heading font-bold text-lg text-foreground mb-1">
            No products found
          </p>
          <p className="text-sm text-muted-foreground">
            {search
              ? `No results for "${search}" in ${activeCategory === "All" ? "any category" : activeCategory}.`
              : "No products in this category yet."}
          </p>
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 text-sm font-heading font-semibold text-primary underline-offset-2 hover:underline"
            >
              Clear search
            </button>
          )}
        </motion.div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i + 1}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </AnimatePresence>
      )}
    </main>
  );
}
