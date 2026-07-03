import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "../data/products";

type ProductsContextValue = {
  products: Product[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  getProduct: (id?: number | string) => Product | undefined;
};

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

const apiBase = import.meta.env?.VITE_API_BASE_URL ?? "http://localhost:4000";

const normalizeProduct = (product: any): Product => ({
  id: String(product.id),
  name: product.name || "Produit",
  brand: product.brand || product.category || "Labootik",
  category: product.category || "",
  subcategory: product.subcategory || "",
  price: typeof product.price === "string" ? parseFloat(product.price) : product.price || 0,
  originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
  images: Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : product.image_url
    ? [product.image_url]
    : ["/src/imports/kids_bags/724376242_1545825960571420_3269164450115240525_n.jpg"],
  colors: Array.isArray(product.colors) && product.colors.length > 0
    ? product.colors
    : [{ name: "Standard", hex: "#E91E8C" }],
  sizes: Array.isArray(product.sizes) && product.sizes.length > 0 ? product.sizes : ["Unique"],
  rating: typeof product.rating === "string" ? parseFloat(product.rating) : product.rating || 4.5,
  reviewCount: product.reviewCount || 0,
  stock: product.stock ?? product.stock_quantity ?? 0,
  isNew: product.isNew ?? false,
  isPromo: product.isPromo ?? false,
  description: product.description || "",
  composition: product.composition || "",
  deliveryInfo: product.deliveryInfo || "",
  tags: Array.isArray(product.tags) ? product.tags : [],
});

async function fetchProductsFromApi(): Promise<Product[]> {
  const res = await fetch(`${apiBase}/products`);
  if (!res.ok) throw new Error("Failed to load products");
  const data = await res.json();
  return data.map(normalizeProduct);
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProductsFromApi();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        error,
        reload: loadProducts,
        getProduct: (id?: number | string) => products.find((product) => String(product.id) === String(id)),
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductsProvider");
  }
  return context;
}
