import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import type { Product } from "../backend.d";

const CATEGORY_PLACEHOLDERS: Record<string, string> = {
  Household: "/assets/generated/product-household.dim_600x600.jpg",
  "Personal Care": "/assets/generated/product-personal-care.dim_600x600.jpg",
  "Food & Grocery": "/assets/generated/product-food-grocery.dim_600x600.jpg",
  "Office Supplies":
    "/assets/generated/product-office-supplies.dim_600x600.jpg",
};

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  open,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const imageUrl =
    product.imageUrl && !product.imageUrl.includes("example.com")
      ? product.imageUrl
      : CATEGORY_PLACEHOLDERS[product.category] ||
        "/assets/generated/product-household.dim_600x600.jpg";

  // Parse description into bullet points if it contains semicolons or newlines
  const descParts = product.description
    .split(/[;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="product_detail.modal"
        className="max-w-2xl p-0 overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div
            className="relative bg-secondary overflow-hidden"
            style={{ minHeight: 280 }}
          >
            <img
              src={imageUrl}
              alt={product.title}
              className="h-full w-full object-cover"
            />
            {product.featured && (
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col p-6 gap-4">
            <DialogHeader className="space-y-1 text-left">
              <Badge variant="secondary" className="w-fit text-xs">
                {product.category}
              </Badge>
              <DialogTitle className="font-display text-xl leading-snug">
                {product.title}
              </DialogTitle>
            </DialogHeader>

            <p className="font-heading font-bold text-2xl text-primary">
              ${product.price.toFixed(2)}
            </p>

            {/* Description */}
            {descParts.length > 1 ? (
              <ul className="text-sm text-muted-foreground space-y-1.5">
                {descParts.map((part) => (
                  <li key={part} className="flex gap-2">
                    <span className="text-primary font-bold shrink-0">·</span>
                    <span>{part}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-heading font-semibold">Qty:</span>
              <div className="flex items-center gap-1 border rounded-lg overflow-hidden">
                <button
                  type="button"
                  className="h-8 w-8 flex items-center justify-center hover:bg-secondary transition-colors"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[2rem] text-center text-sm font-heading font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  className="h-8 w-8 flex items-center justify-center hover:bg-secondary transition-colors"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 mt-auto">
              <Button
                data-ocid="product_detail.add_cart_button"
                className="w-full font-heading font-semibold"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add {quantity > 1 ? `${quantity} items` : "to Cart"}
              </Button>
              <Button
                data-ocid="product_detail.buy_amazon_button"
                variant="outline"
                className="w-full font-heading font-semibold"
                asChild
              >
                <a
                  href={product.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Buy on Amazon
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Close button */}
        <button
          type="button"
          data-ocid="product_detail.close_button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-secondary transition-colors z-10"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </DialogContent>
    </Dialog>
  );
}
