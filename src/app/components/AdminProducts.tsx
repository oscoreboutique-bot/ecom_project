import { useState, useEffect, useRef } from "react";
import { Plus, Search, Edit, Trash2, AlertCircle, X, Save } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { clearAdminSession, getAuthToken } from "../data/adminAuth";
import { useProducts } from "../context/ProductsContext";

type Product = {
  id?: number;
  name: string;
  description?: string;
  price: number;
  category?: string;
  image_url?: string;
  images?: string[];
  stock_quantity?: number;
  sku?: string;
};

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    category: "",
    image_url: "",
    images: [],
    stock_quantity: 0,
    sku: "",
  });
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  const apiBase = import.meta.env?.VITE_API_BASE_URL ?? "http://localhost:4000";
  const token = getAuthToken();
  const { reload } = useProducts();

  const handleUnauthorized = () => {
    clearAdminSession();
    setError("Session expirée ou invalide. Rechargez la page et reconnectez-vous.");
    window.location.reload();
  };

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${apiBase}/admin/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        throw new Error("Failed to fetch products");
      }
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading products");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      setError("Le nom et le prix sont requis");
      return;
    }

    const images = Array.isArray(formData.images) ? formData.images.filter(Boolean) : [];
    if (images.length === 0 || images.length > 5) {
      setError("Ajoutez entre 1 et 5 images pour ce produit");
      return;
    }

    try {
      const method = editingProduct ? "PUT" : "POST";
      const url = editingProduct
        ? `${apiBase}/admin/products/${editingProduct.id}`
        : `${apiBase}/admin/products`;

      const payload = {
        ...formData,
        images,
        image_url: images[0] || formData.image_url || null,
      };

      console.log("AdminProducts submit payload", payload);

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const responseText = await res.text();
        console.error("Failed to save product", res.status, responseText);        if (res.status === 401) {
          handleUnauthorized();
          return;
        }        throw new Error(`Failed to save product: ${res.status} ${responseText}`);
      }

      await fetchProducts();
      await reload();
      setShowForm(false);
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: 0,
        category: "",
        image_url: "",
        images: [],
        stock_quantity: 0,
        sku: "",
      });
      setImagePreviews([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error saving product");
      console.error(err);
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce produit?")) return;

    try {
      const res = await fetch(`${apiBase}/admin/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleUnauthorized();
          return;
        }
        throw new Error("Failed to delete product");
      }
      await fetchProducts();
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error deleting product");
    }
  };

  const readFileAsDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });

  const handleFiles = async (files: File[]) => {
    try {
      const currentImages = [...(formData.images || [])];
      for (const file of files) {
        if (currentImages.length >= 5) break;
        const dataUrl = await readFileAsDataUrl(file);
        currentImages.push(dataUrl);
      }
      const nextImages = currentImages.slice(0, 5);
      setFormData({ ...formData, images: nextImages, image_url: nextImages[0] || "" });
      setImagePreviews(nextImages);
    } catch (err) {
      setError("Impossible de lire le fichier image.");
    }
  };

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files).filter((file) => file.type.startsWith("image/"));
    if (files.length > 0) {
      await handleFiles(files);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const removeImage = (index: number) => {
    const nextImages = (formData.images || []).filter((_, i) => i !== index);
    setFormData({ ...formData, images: nextImages, image_url: nextImages[0] || "" });
    setImagePreviews(nextImages);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      ...product,
      images: product.images || (product.image_url ? [product.image_url] : []),
    });
    setImagePreviews(product.images || (product.image_url ? [product.image_url] : []));
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      price: 0,
      category: "",
      image_url: "",
      images: [],
      stock_quantity: 0,
      sku: "",
    });
    setImagePreviews([]);
    setShowForm(true);
  };

  const filtered = products.filter(
    (p) =>
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1A1A1A]">Gestion des produits</h2>
          <p className="text-[#9B7A92] text-sm mt-1">{products.length} produits au total</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-[#E91E8C] text-white px-4 py-2 rounded-2xl font-semibold hover:bg-[#C2185B] transition"
        >
          <Plus size={18} />
          Ajouter un produit
        </motion.button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-2xl border border-[#E91E8C]/15 bg-white focus:outline-none focus:border-[#E91E8C]"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-gap-2 bg-red-50 border border-red-200 p-4 rounded-2xl text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-[#1A1A1A]">
                  {editingProduct ? "Modifier le produit" : "Ajouter un produit"}
                </h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-[#9B7A92] hover:text-[#1A1A1A]"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Nom du produit *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="col-span-2 px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C]"
                    required
                  />

                  <input
                    type="number"
                    placeholder="Prix (FCFA) *"
                    value={formData.price || ""}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C]"
                    required
                  />

                  <input
                    type="number"
                    placeholder="Quantité en stock"
                    value={formData.stock_quantity || ""}
                    onChange={(e) => setFormData({ ...formData, stock_quantity: parseInt(e.target.value) || 0 })}
                    className="px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C]"
                  />

                  <input
                    type="text"
                    placeholder="Catégorie"
                    value={formData.category || ""}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C]"
                  />

                  <input
                    type="text"
                    placeholder="SKU"
                    value={formData.sku || ""}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C]"
                  />

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-[#1A1A1A] mb-2">Images du produit (4 à 5)</label>
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      className={`w-full min-h-[180px] rounded-3xl border-2 border-dashed p-4 flex flex-col items-center justify-center text-center transition ${
                        isDragging ? "border-[#E91E8C] bg-[#FFF0F6]" : "border-[#E91E8C]/30 bg-[#FFF5FB]"
                      }`}
                    >
                      {imagePreviews.length > 0 ? (
                        <div className="grid grid-cols-2 gap-3 w-full">
                          {imagePreviews.map((src, index) => (
                            <div key={index} className="relative overflow-hidden rounded-3xl border border-[#E91E8C]/20 bg-white">
                              <img src={src} alt={`Aperçu ${index + 1}`} className="h-32 w-full object-cover" />
                              <button
                                type="button"
                                onClick={() => removeImage(index)}
                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center shadow"
                              >
                                <X size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-[#1A1A1A] font-semibold">Déposez jusqu'à 5 images ici</p>
                          <p className="text-[#9B7A92] text-sm">Glissez-déposez ou cliquez pour sélectionner des fichiers</p>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={triggerFileSelect}
                        className="mt-4 px-4 py-2 rounded-2xl bg-[#E91E8C] text-white text-sm hover:bg-[#C2185B] transition"
                      >
                        Choisir des images
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []).filter((file) => file.type.startsWith("image/"));
                          if (files.length > 0) void handleFiles(files);
                        }}
                      />
                    </div>
                    <p className="text-[#9B7A92] text-xs mt-2">
                      Minimum 4 images, maximum 5 images.
                    </p>
                  </div>
                </div>

                <textarea
                  placeholder="Description"
                  value={formData.description || ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-[#E91E8C]/15 focus:outline-none focus:border-[#E91E8C] h-24"
                />

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E91E8C] text-white px-6 py-3 rounded-2xl font-semibold hover:bg-[#C2185B] transition"
                  >
                    <Save size={18} />
                    {editingProduct ? "Modifier" : "Ajouter"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-3 rounded-2xl border border-[#E91E8C]/20 font-semibold text-[#1A1A1A] hover:bg-[#FCE8F4] transition"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.08)] overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-[#9B7A92]">Chargement des produits...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-[#9B7A92]">Aucun produit trouvé</div>
        ) : (
          <table className="w-full">
            <thead className="border-b border-[rgba(26,15,0,0.08)]">
              <tr className="bg-[#FCE8F4]">
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Produit</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Prix</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Stock</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#1A1A1A]">Catégorie</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-[#1A1A1A]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(26,15,0,0.08)]">
              {filtered.map((product) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="hover:bg-[#FFF5FB] transition"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-[#1A1A1A]">{product.name}</p>
                      <p className="text-xs text-[#9B7A92]">SKU: {product.sku || "-"}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#1A1A1A] font-medium">
                    {product.price.toLocaleString()} FCFA
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        (product.stock_quantity || 0) > 10
                          ? "bg-emerald-50 text-emerald-600"
                          : (product.stock_quantity || 0) > 0
                          ? "bg-orange-50 text-orange-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {product.stock_quantity || 0} unités
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#9B7A92]">{product.category || "-"}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => handleEdit(product)}
                        className="p-2 hover:bg-[#E91E8C]/10 rounded-lg text-[#E91E8C] transition"
                      >
                        <Edit size={18} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        onClick={() => handleDelete(product.id)}
                        className="p-2 hover:bg-red-100 rounded-lg text-red-600 transition"
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
