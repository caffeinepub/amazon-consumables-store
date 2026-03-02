import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Product } from "../backend.d";
import { useAddProduct, useUpdateProduct } from "../hooks/useQueries";

const CATEGORIES = [
  "Household",
  "Personal Care",
  "Food & Grocery",
  "Office Supplies",
];

interface ProductFormModalProps {
  open: boolean;
  onClose: () => void;
  editProduct?: Product | null;
}

interface FormData {
  title: string;
  description: string;
  price: string;
  category: string;
  amazonUrl: string;
  imageUrl: string;
  featured: boolean;
}

const emptyForm: FormData = {
  title: "",
  description: "",
  price: "",
  category: "Household",
  amazonUrl: "",
  imageUrl: "",
  featured: false,
};

export function ProductFormModal({
  open,
  onClose,
  editProduct,
}: ProductFormModalProps) {
  const [form, setForm] = useState<FormData>(emptyForm);
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();

  useEffect(() => {
    if (editProduct) {
      setForm({
        title: editProduct.title,
        description: editProduct.description,
        price: editProduct.price.toFixed(2),
        category: editProduct.category,
        amazonUrl: editProduct.amazonUrl,
        imageUrl: editProduct.imageUrl,
        featured: editProduct.featured,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editProduct]);

  const isPending = addProduct.isPending || updateProduct.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number.parseFloat(form.price);
    if (Number.isNaN(price) || price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    try {
      if (editProduct) {
        await updateProduct.mutateAsync({
          id: editProduct.id,
          title: form.title,
          description: form.description,
          price,
          category: form.category,
          amazonUrl: form.amazonUrl,
          imageUrl: form.imageUrl,
          featured: form.featured,
        });
        toast.success("Product updated successfully");
      } else {
        await addProduct.mutateAsync({
          title: form.title,
          description: form.description,
          price,
          category: form.category,
          amazonUrl: form.amazonUrl,
          imageUrl: form.imageUrl,
          featured: form.featured,
        });
        toast.success("Product added successfully");
      }
      onClose();
    } catch {
      toast.error("Failed to save product");
    }
  };

  const set =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="product_form.modal"
        className="max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {editProduct ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Title */}
          <div className="space-y-1.5">
            <Label
              htmlFor="p-title"
              className="font-heading font-semibold text-xs"
            >
              Product Title *
            </Label>
            <Input
              data-ocid="product_form.title_input"
              id="p-title"
              value={form.title}
              onChange={set("title")}
              placeholder="e.g. Mrs. Meyer's Clean Day Dish Soap"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label
              htmlFor="p-desc"
              className="font-heading font-semibold text-xs"
            >
              Description *
            </Label>
            <Textarea
              data-ocid="product_form.description_textarea"
              id="p-desc"
              value={form.description}
              onChange={set("description")}
              placeholder="Product description. Use semicolons to create bullet points."
              rows={3}
              required
            />
          </div>

          {/* Price + Category row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="p-price"
                className="font-heading font-semibold text-xs"
              >
                Price (USD) *
              </Label>
              <Input
                data-ocid="product_form.price_input"
                id="p-price"
                type="number"
                step="0.01"
                min="0.01"
                value={form.price}
                onChange={set("price")}
                placeholder="9.99"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label className="font-heading font-semibold text-xs">
                Category *
              </Label>
              <Select
                value={form.category}
                onValueChange={(v) =>
                  setForm((prev) => ({ ...prev, category: v }))
                }
              >
                <SelectTrigger data-ocid="product_form.category_select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Amazon URL */}
          <div className="space-y-1.5">
            <Label
              htmlFor="p-amazon"
              className="font-heading font-semibold text-xs"
            >
              Amazon URL *
            </Label>
            <Input
              data-ocid="product_form.amazon_url_input"
              id="p-amazon"
              type="url"
              value={form.amazonUrl}
              onChange={set("amazonUrl")}
              placeholder="https://amazon.com/dp/..."
              required
            />
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <Label
              htmlFor="p-image"
              className="font-heading font-semibold text-xs"
            >
              Image URL (optional)
            </Label>
            <Input
              data-ocid="product_form.image_url_input"
              id="p-image"
              type="url"
              value={form.imageUrl}
              onChange={set("imageUrl")}
              placeholder="https://..."
            />
          </div>

          {/* Featured */}
          <div className="flex items-center gap-2">
            <Checkbox
              data-ocid="product_form.featured_checkbox"
              id="p-featured"
              checked={form.featured}
              onCheckedChange={(c) =>
                setForm((prev) => ({ ...prev, featured: !!c }))
              }
            />
            <Label
              htmlFor="p-featured"
              className="font-heading font-semibold text-xs cursor-pointer"
            >
              Featured on homepage
            </Label>
          </div>

          <DialogFooter className="gap-2">
            <Button
              data-ocid="product_form.cancel_button"
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isPending}
              className="font-heading"
            >
              Cancel
            </Button>
            <Button
              data-ocid="product_form.submit_button"
              type="submit"
              disabled={isPending}
              className="font-heading font-semibold"
            >
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editProduct ? "Save Changes" : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
