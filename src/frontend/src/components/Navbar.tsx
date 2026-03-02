import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { LogIn, LogOut, Package, Shield, ShoppingCart } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCart } from "../hooks/useQueries";

interface NavbarProps {
  isAdmin: boolean;
  onCartClick: () => void;
}

export function Navbar({ isAdmin, onCartClick }: NavbarProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: cart } = useGetCart();

  const cartCount = cart?.items.length ?? 0;
  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          aria-label="ConsumaShop Home"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-xs group-hover:shadow transition-shadow">
            <Package className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Consuma<span className="text-primary">Shop</span>
          </span>
        </Link>

        {/* Center nav links */}
        <div className="flex items-center gap-1">
          <Link
            to="/products"
            search={{ category: "All" }}
            data-ocid="nav.products_link"
            className="font-heading font-semibold text-sm px-3 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Products
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              data-ocid="nav.admin_link"
              className="font-heading font-semibold text-sm px-3 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors flex items-center gap-1.5"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Cart */}
          <button
            type="button"
            data-ocid="nav.cart_button"
            onClick={onCartClick}
            className="relative w-10 h-10 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingCart className="h-5 w-5 text-foreground" />
            {cartCount > 0 && (
              <span className="cart-badge">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>

          {/* Auth */}
          {isLoggedIn ? (
            <Button
              data-ocid="nav.logout_button"
              variant="outline"
              size="sm"
              onClick={() => clear()}
              className="font-heading font-semibold text-xs hidden sm:flex"
            >
              <LogOut className="h-3.5 w-3.5 mr-1.5" />
              Sign Out
            </Button>
          ) : (
            <Button
              data-ocid="nav.login_button"
              size="sm"
              onClick={() => login()}
              disabled={isLoggingIn}
              className="font-heading font-semibold text-xs"
            >
              <LogIn className="h-3.5 w-3.5 mr-1.5" />
              {isLoggingIn ? "Signing in…" : "Sign In"}
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
