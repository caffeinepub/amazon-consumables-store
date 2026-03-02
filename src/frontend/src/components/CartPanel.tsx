import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import type { Cart, Product } from "../backend.d";
import {
  useClearCart,
  useRemoveFromCart,
  useUpdateCartQuantity,
} from "../hooks/useQueries";

interface CartPanelProps {
  open: boolean;
  onClose: () => void;
  cart: Cart;
  products: Product[];
}

export function CartPanel({ open, onClose, cart, products }: CartPanelProps) {
  const removeFromCart = useRemoveFromCart();
  const updateQuantity = useUpdateCartQuantity();
  const clearCart = useClearCart();

  const productMap = new Map(products.map((p) => [p.id.toString(), p]));

  const cartItems = cart.items
    .map((item) => ({
      item,
      product: productMap.get(item.productId.toString()),
    }))
    .filter((x): x is { item: typeof x.item; product: Product } => !!x.product);

  const total = cartItems.reduce(
    (sum, { item, product }) => sum + product.price * Number(item.quantity),
    0,
  );

  const handleRemove = async (productId: bigint) => {
    try {
      await removeFromCart.mutateAsync(productId);
      toast.success("Removed from cart");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleUpdateQty = async (
    productId: bigint,
    delta: number,
    current: bigint,
  ) => {
    const next = Number(current) + delta;
    if (next <= 0) {
      handleRemove(productId);
      return;
    }
    try {
      await updateQuantity.mutateAsync({ productId, quantity: BigInt(next) });
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const handleClear = async () => {
    try {
      await clearCart.mutateAsync();
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  const handleBuyAll = () => {
    for (const { product } of cartItems) {
      window.open(product.amazonUrl, "_blank", "noopener,noreferrer");
    }
    toast.success("Opening all Amazon links…");
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        data-ocid="cart.panel"
        side="right"
        className="w-full sm:max-w-md p-0 flex flex-col"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-xl flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              Your Cart
              {cart.items.length > 0 && (
                <span className="text-sm font-body font-normal text-muted-foreground">
                  ({cart.items.length}{" "}
                  {cart.items.length === 1 ? "item" : "items"})
                </span>
              )}
            </SheetTitle>
          </div>
        </SheetHeader>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 gap-4 px-6 py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
              <ShoppingBag className="h-7 w-7 text-muted-foreground" />
            </div>
            <div>
              <p className="font-heading font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Browse products and add items you love.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="font-heading"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6">
              <AnimatePresence initial={false}>
                {cartItems.map(({ item, product }, idx) => (
                  <motion.div
                    key={item.productId.toString()}
                    data-ocid={`cart.item.${idx + 1}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex gap-3 py-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-secondary">
                        <img
                          src={
                            product.imageUrl &&
                            !product.imageUrl.includes("example.com")
                              ? product.imageUrl
                              : "/assets/generated/product-household.dim_600x600.jpg"
                          }
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-semibold text-sm leading-snug line-clamp-2">
                          {product.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {product.category}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 border rounded-md overflow-hidden">
                            <button
                              type="button"
                              className="h-6 w-6 flex items-center justify-center hover:bg-secondary transition-colors text-xs"
                              onClick={() =>
                                handleUpdateQty(
                                  item.productId,
                                  -1,
                                  item.quantity,
                                )
                              }
                              aria-label="Decrease"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1.5rem] text-center text-xs font-semibold">
                              {item.quantity.toString()}
                            </span>
                            <button
                              type="button"
                              className="h-6 w-6 flex items-center justify-center hover:bg-secondary transition-colors text-xs"
                              onClick={() =>
                                handleUpdateQty(
                                  item.productId,
                                  1,
                                  item.quantity,
                                )
                              }
                              aria-label="Increase"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-heading font-bold text-sm text-primary">
                            $
                            {(product.price * Number(item.quantity)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        data-ocid={`cart.remove_button.${idx + 1}`}
                        onClick={() => handleRemove(item.productId)}
                        className="self-start text-muted-foreground hover:text-destructive transition-colors p-1"
                        aria-label="Remove from cart"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    {idx < cartItems.length - 1 && <Separator />}
                  </motion.div>
                ))}
              </AnimatePresence>
            </ScrollArea>

            {/* Footer */}
            <div className="border-t px-6 pt-4 pb-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-sm">
                  Subtotal
                </span>
                <span className="font-heading font-bold text-xl text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Final prices may vary on Amazon. Shipping calculated at
                checkout.
              </p>
              <div className="flex flex-col gap-2">
                <Button
                  data-ocid="cart.buy_all_button"
                  className="w-full font-heading font-semibold"
                  onClick={handleBuyAll}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Buy All on Amazon
                </Button>
                <Button
                  data-ocid="cart.clear_button"
                  variant="outline"
                  size="sm"
                  className="w-full font-heading text-destructive hover:text-destructive hover:bg-destructive/5"
                  onClick={handleClear}
                  disabled={clearCart.isPending}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                  Clear Cart
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
