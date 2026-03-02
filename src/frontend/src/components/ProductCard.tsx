import { Button } from "@/components/ui/button";
import { ExternalLink, Eye, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend.d";

const CATEGORY_COLORS: Record<string, string> = {
  Household: "bg-emerald-100 text-emerald-800",
  "Personal Care": "bg-rose-100 text-rose-800",
  "Food & Grocery": "bg-amber-100 text-amber-800",
  "Office Supplies": "bg-blue-100 text-blue-800",
};

const CATEGORY_PLACEHOLDERS: Record<string, string> = {
  Household: "/assets/generated/product-household.dim_600x600.jpg",
  "Personal Care": "/assets/generated/product-personal-care.dim_600x600.jpg",
  "Food & Grocery": "/assets/generated/product-food-grocery.dim_600x600.jpg",
  "Office Supplies":
    "/assets/generated/product-office-supplies.dim_600x600.jpg",
};

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({
  product,
  index,
  onAddToCart,
  onViewDetails,
}: ProductCardProps) {
  const imageUrl =
    product.imageUrl && !product.imageUrl.includes("example.com")
      ? product.imageUrl
      : CATEGORY_PLACEHOLDERS[product.category] ||
        "/assets/generated/product-household.dim_600x600.jpg";

  const badgeClass =
    CATEGORY_COLORS[product.category] ||
    "bg-secondary text-secondary-foreground";

  return (
    <motion.article
      data-ocid={`products.item.${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
      className="group relative flex flex-col bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
    >
      {/* Image — clickable area */}
      <button
        type="button"
        className="relative overflow-hidden cursor-pointer text-left border-0 p-0 bg-transparent w-full"
        style={{ aspectRatio: "4/3" }}
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.title}`}
      >
        <img
          src={imageUrl}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            Featured
          </span>
        )}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        <span
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-card shadow-xs"
          aria-hidden="true"
        >
          <Eye className="h-4 w-4 text-foreground" />
        </span>
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeClass}`}
          >
            {product.category}
          </span>
          <span className="font-heading font-bold text-lg text-foreground shrink-0">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          className="font-heading font-semibold text-sm text-foreground leading-snug line-clamp-2 cursor-pointer hover:text-primary transition-colors text-left"
          onClick={() => onViewDetails(product)}
        >
          {product.title}
        </button>

        <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-2">
          <Button
            size="sm"
            className="flex-1 font-heading font-semibold text-xs h-8"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart className="h-3.5 w-3.5 mr-1.5" />
            Add to Cart
          </Button>
          <Button size="sm" variant="outline" className="h-8 px-2.5" asChild>
            <a
              href={product.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy on Amazon"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
