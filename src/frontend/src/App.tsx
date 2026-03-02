import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { Product } from "./backend.d";
import { CartPanel } from "./components/CartPanel";
import { Navbar } from "./components/Navbar";
import { ProductDetailModal } from "./components/ProductDetailModal";
import {
  useAddToCart,
  useGetCart,
  useGetProducts,
  useIsAdmin,
} from "./hooks/useQueries";
import { AdminPage } from "./pages/AdminPage";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";

// ── Route definitions ──────────────────────────────────────
const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomeRouteComponent,
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || "All",
  }),
  component: ProductsRouteComponent,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminRouteComponent,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ── Route components (consume global context) ─────────────
// We pass state down via a global context pattern through module-level callbacks
// since TanStack Router route components can't directly receive props.

type ProductAction = (product: Product, quantity?: number) => void;
type SimpleProductAction = (product: Product) => void;

let globalOnAddToCart: ProductAction = () => {};
let globalOnViewDetails: SimpleProductAction = () => {};

function HomeRouteComponent() {
  return (
    <HomePage
      onAddToCart={globalOnAddToCart}
      onViewDetails={globalOnViewDetails}
    />
  );
}

function ProductsRouteComponent() {
  const { category } = productsRoute.useSearch();
  return (
    <ProductsPage
      onAddToCart={globalOnAddToCart}
      onViewDetails={globalOnViewDetails}
      initialCategory={category}
    />
  );
}

function AdminRouteComponent() {
  const { data: isAdmin, isLoading } = useIsAdmin();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <Shield className="h-7 w-7 text-destructive" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">
            Access Restricted
          </h2>
          <p className="text-muted-foreground text-sm">
            You need admin permissions to access this page. Please sign in with
            an admin account.
          </p>
        </div>
      </div>
    );
  }

  return <AdminPage />;
}

// ── Root layout ────────────────────────────────────────────
function RootLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const { data: cart = { items: [] } } = useGetCart();
  const { data: products = [] } = useGetProducts();
  const { data: isAdmin = false } = useIsAdmin();
  const addToCart = useAddToCart();

  const handleAddToCart = useCallback(
    async (product: Product, quantity = 1) => {
      try {
        await addToCart.mutateAsync({
          productId: product.id,
          quantity: BigInt(quantity),
        });
        toast.success(`Added "${product.title}" to cart`, {
          action: {
            label: "View Cart",
            onClick: () => setCartOpen(true),
          },
        });
      } catch {
        toast.error("Failed to add to cart. Please sign in first.");
      }
    },
    [addToCart],
  );

  const handleViewDetails = useCallback((product: Product) => {
    setDetailProduct(product);
    setDetailOpen(true);
  }, []);

  // Wire up global callbacks for route components
  globalOnAddToCart = handleAddToCart;
  globalOnViewDetails = handleViewDetails;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isAdmin={isAdmin} onCartClick={() => setCartOpen(true)} />
      <div className="flex-1">
        <Outlet />
      </div>
      <footer className="border-t bg-secondary/30 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      <CartPanel
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={products}
      />

      <ProductDetailModal
        product={detailProduct}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <Toaster richColors position="top-right" />
    </div>
  );
}

// ── App entry ──────────────────────────────────────────────
export default function App() {
  return <RouterProvider router={router} />;
}
