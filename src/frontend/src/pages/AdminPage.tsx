import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ExternalLink,
  Loader2,
  Package,
  Pencil,
  Plus,
  Shield,
  Trash2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { ProductFormModal } from "../components/ProductFormModal";
import { useDeleteProduct, useGetProducts } from "../hooks/useQueries";

const CATEGORY_COLORS: Record<string, string> = {
  Household: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Personal Care": "bg-rose-100 text-rose-800 border-rose-200",
  "Food & Grocery": "bg-amber-100 text-amber-800 border-amber-200",
  "Office Supplies": "bg-blue-100 text-blue-800 border-blue-200",
};

const CATEGORY_PLACEHOLDERS: Record<string, string> = {
  Household: "/assets/generated/product-household.dim_600x600.jpg",
  "Personal Care": "/assets/generated/product-personal-care.dim_600x600.jpg",
  "Food & Grocery": "/assets/generated/product-food-grocery.dim_600x600.jpg",
  "Office Supplies":
    "/assets/generated/product-office-supplies.dim_600x600.jpg",
};

function getProductImage(product: {
  imageUrl: string;
  category: string;
}): string {
  // If imageUrl looks like an external URL that might fail (e.g., example.com placeholder),
  // use local category placeholder instead
  if (!product.imageUrl || product.imageUrl.includes("example.com")) {
    return (
      CATEGORY_PLACEHOLDERS[product.category] ||
      "/assets/generated/product-household.dim_600x600.jpg"
    );
  }
  return product.imageUrl;
}

export function AdminPage() {
  const { data: products, isLoading } = useGetProducts();
  const deleteProduct = useDeleteProduct();

  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  const handleEdit = (product: Product) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditProduct(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    try {
      await deleteProduct.mutateAsync(deleteTarget.id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
    setDeleteTarget(null);
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between mb-8 gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="h-4 w-4 text-primary" />
            <span className="font-heading font-semibold text-xs text-primary uppercase tracking-wider">
              Admin Dashboard
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            Product Catalog
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your store's product listings.
          </p>
        </div>
        <Button
          data-ocid="admin.add_product_button"
          onClick={() => setShowForm(true)}
          className="font-heading font-semibold shrink-0"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          Add Product
        </Button>
      </motion.div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
            <Skeleton key={i} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      ) : !products?.length ? (
        <div className="text-center py-20 rounded-xl bg-secondary/40">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="font-heading font-bold text-lg text-foreground mb-1">
            No products yet
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Add your first product to get started.
          </p>
          <Button
            onClick={() => setShowForm(true)}
            className="font-heading font-semibold"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add Product
          </Button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-xl border overflow-hidden bg-card"
        >
          <Table data-ocid="admin.product_table">
            <TableHeader>
              <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider w-16">
                  Image
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider">
                  Product
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider hidden md:table-cell">
                  Category
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider">
                  Price
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider hidden lg:table-cell">
                  Featured
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider hidden lg:table-cell">
                  Amazon
                </TableHead>
                <TableHead className="font-heading font-bold text-xs uppercase tracking-wider text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product, idx) => (
                <TableRow
                  key={product.id.toString()}
                  className="hover:bg-secondary/30 transition-colors"
                >
                  <TableCell>
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-secondary shrink-0">
                      <img
                        src={getProductImage(product)}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-[200px]">
                      <p className="font-heading font-semibold text-sm line-clamp-1">
                        {product.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                        {product.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
                        CATEGORY_COLORS[product.category] ||
                        "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {product.category}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-heading font-bold text-sm text-primary">
                      ${product.price.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {product.featured ? (
                      <Badge className="text-[10px] bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
                        ★ Featured
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <a
                      href={product.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1 font-heading font-semibold"
                    >
                      View <ExternalLink className="h-3 w-3" />
                    </a>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        data-ocid={`admin.edit_button.${idx + 1}`}
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-secondary"
                        onClick={() => handleEdit(product)}
                        aria-label="Edit product"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        data-ocid={`admin.delete_button.${idx + 1}`}
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => setDeleteTarget(product)}
                        aria-label="Delete product"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      )}

      {/* Product form modal */}
      <ProductFormModal
        open={showForm}
        onClose={handleCloseForm}
        editProduct={editProduct}
      />

      {/* Delete confirmation dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete Product?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove{" "}
              <strong>{deleteTarget?.title}</strong> from your catalog. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="font-heading font-semibold">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="font-heading font-semibold bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={handleDeleteConfirm}
              disabled={deleteProduct.isPending}
            >
              {deleteProduct.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
