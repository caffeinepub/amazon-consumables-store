import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend.d";
import { ProductCard } from "../components/ProductCard";
import { useGetFeaturedProducts } from "../hooks/useQueries";

const CATEGORIES = [
  {
    name: "Household",
    icon: "🏠",
    desc: "Cleaning & home care",
    image: "/assets/generated/product-household.dim_600x600.jpg",
    color: "bg-emerald-50 border-emerald-200",
    textColor: "text-emerald-800",
  },
  {
    name: "Personal Care",
    icon: "✨",
    desc: "Beauty & wellness",
    image: "/assets/generated/product-personal-care.dim_600x600.jpg",
    color: "bg-rose-50 border-rose-200",
    textColor: "text-rose-800",
  },
  {
    name: "Food & Grocery",
    icon: "🛒",
    desc: "Pantry staples",
    image: "/assets/generated/product-food-grocery.dim_600x600.jpg",
    color: "bg-amber-50 border-amber-200",
    textColor: "text-amber-800",
  },
  {
    name: "Office Supplies",
    icon: "📎",
    desc: "Workspace essentials",
    image: "/assets/generated/product-office-supplies.dim_600x600.jpg",
    color: "bg-blue-50 border-blue-200",
    textColor: "text-blue-800",
  },
];

const FEATURES = [
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Verified Amazon Links",
    desc: "Every product links directly to Amazon for secure purchasing.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Curated Selection",
    desc: "Handpicked consumables that are worth restocking.",
  },
  {
    icon: <Truck className="h-5 w-5" />,
    title: "Fast Delivery via Amazon",
    desc: "Prime eligible products ship in 1–2 days.",
  },
];

interface HomePageProps {
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function HomePage({ onAddToCart, onViewDetails }: HomePageProps) {
  const { data: featured, isLoading } = useGetFeaturedProducts();

  return (
    <main>
      {/* Hero */}
      <section
        data-ocid="hero.section"
        className="relative overflow-hidden bg-card"
      >
        <div className="relative h-[380px] md:h-[460px]">
          <img
            src="/assets/generated/hero-banner.dim_1200x400.jpg"
            alt="ConsumaShop — premium consumables"
            className="h-full w-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-xl"
              >
                <p className="text-primary-foreground/80 font-heading font-semibold text-sm uppercase tracking-widest mb-3">
                  Everyday Essentials
                </p>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                  Stock up on what
                  <br />
                  <span className="italic">actually matters.</span>
                </h1>
                <p className="text-white/80 text-base mb-6 max-w-sm font-body">
                  Curated consumables from Amazon — household, personal care,
                  grocery, and more — all in one place.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Button
                    size="lg"
                    className="font-heading font-bold shadow-panel hover:shadow-lg transition-shadow"
                    asChild
                  >
                    <Link to="/products" search={{ category: "All" }}>
                      Shop Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-heading font-bold bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white backdrop-blur-sm"
                    asChild
                  >
                    <Link to="/products" search={{ category: "All" }}>
                      Browse Categories
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <div className="border-y bg-secondary/50">
        <div className="container mx-auto px-4 py-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
                className="flex items-start gap-3 px-2"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                  {f.icon}
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-foreground">
                    {f.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Shop by Category
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Find what you need, fast.
            </p>
          </div>
          <Link
            to="/products"
            search={{ category: "All" }}
            className="font-heading font-semibold text-sm text-primary flex items-center gap-1 hover:gap-2 transition-all"
          >
            All products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.4 }}
            >
              <Link
                to="/products"
                search={{ category: cat.name }}
                className={`group flex flex-col overflow-hidden rounded-xl border ${cat.color} hover:shadow-card transition-all duration-300 hover:-translate-y-0.5`}
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3">
                  <span className="text-lg">{cat.icon}</span>
                  <p
                    className={`font-heading font-bold text-sm mt-0.5 ${cat.textColor}`}
                  >
                    {cat.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{cat.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="h-4 w-4 text-primary fill-primary" />
              <span className="font-heading font-semibold text-xs text-primary uppercase tracking-wider">
                Editor's Picks
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Featured Products
            </h2>
          </div>
          <Link
            to="/products"
            search={{ category: "All" }}
            className="font-heading font-semibold text-sm text-primary flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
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
        ) : !featured?.length ? (
          <div className="text-center py-16 rounded-xl bg-secondary/50">
            <ShoppingCart className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-heading font-semibold text-foreground">
              No featured products yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Check back soon for curated picks.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i + 1}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer CTA */}
      <section className="bg-foreground text-background">
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
            Ready to restock?
          </h2>
          <p className="text-background/70 mb-6 max-w-md mx-auto font-body">
            Browse our full catalog of premium consumables — organized, curated,
            and one click away from Amazon.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="font-heading font-bold border-background/30 text-background hover:bg-background/10 hover:text-background"
            asChild
          >
            <Link to="/products" search={{ category: "All" }}>
              Explore All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
