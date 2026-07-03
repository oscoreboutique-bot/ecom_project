import { useState } from "react";
import { X, ShoppingBag, Heart, Star, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { useCartStore } from "../store/cartStore";

type QuickViewModalProps = {
  product: Product | null;
  onClose: () => void;
  onFullView: (product: Product) => void;
};

export function QuickViewModal({ product, onClose, onFullView }: QuickViewModalProps) {
  const { addItem, toggleWishlist, wishlist } = useCartStore();
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);

  const isWishlisted = product ? wishlist.includes(product.id) : false;

  const handleAdd = () => {
    if (!product || !selectedSize) return;
    addItem(product, selectedColor || product.colors[0]?.name || "Unique", selectedSize);
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 1200);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[rgba(233,30,140,0.1)]"
          >
            <button onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-md hover:bg-[#FCE8F4] transition-colors">
              <X size={18} />
            </button>
            <div className="grid sm:grid-cols-2">
              <div className="aspect-[3/4] sm:aspect-auto overflow-hidden rounded-t-3xl sm:rounded-l-3xl sm:rounded-tr-none bg-[#FCE8F4]">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <p className="text-[#E91E8C] font-semibold text-xs uppercase tracking-wide">{product.brand}</p>
                  <h3 className="text-[#1A1A1A] mt-1 leading-snug"
                    style={{ fontFamily: "var(--font-display)", fontSize: "1.15rem", fontWeight: 700 }}>
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex">
                      {[1,2,3,4,5].map((s) => (
                        <Star key={s} size={12}
                          fill={s <= Math.floor(product.rating) ? "#D4A017" : "none"}
                          className={s <= Math.floor(product.rating) ? "text-[#D4A017]" : "text-[#E0D5C5]"} />
                      ))}
                    </div>
                    <span className="text-[#9B7A92] text-xs">({product.reviewCount})</span>
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-[#E91E8C] font-bold text-xl">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-[#9B7A92] text-sm line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>

                {product.colors.length > 0 && (
                  <div>
                    <p className="text-[#1A1A1A] text-xs font-semibold mb-2">Couleur</p>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((c) => (
                        <button key={c.name} onClick={() => setSelectedColor(c.name)}
                          className={`px-2.5 py-1.5 rounded-lg border text-xs transition-all flex items-center gap-1.5 ${
                            (selectedColor || product.colors[0]?.name) === c.name
                              ? "border-[#E91E8C] bg-[#E91E8C]/10 text-[#E91E8C] font-semibold"
                              : "border-[rgba(26,26,26,0.15)] text-[#1A1A1A]"
                          }`}>
                          <span style={{ backgroundColor: c.hex }} className="w-3 h-3 rounded-full border border-[rgba(26,26,26,0.1)]" />
                          {c.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-[#1A1A1A] text-xs font-semibold mb-2">Taille</p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((size) => (
                      <button key={size} onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                          selectedSize === size
                            ? "border-[#E91E8C] bg-[#E91E8C] text-white"
                            : "border-[rgba(26,26,26,0.15)] text-[#1A1A1A] hover:border-[#E91E8C]/50"
                        }`}>
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && <p className="text-[#9B7A92] text-xs mt-1">Sélectionne une taille</p>}
                </div>

                {product.stock <= 5 && (
                  <p className="text-red-500 text-xs font-semibold">⚡ Plus que {product.stock} en stock !</p>
                )}

                <div className="flex gap-2 mt-auto">
                  <motion.button whileTap={{ scale: 0.97 }} onClick={handleAdd} disabled={!selectedSize}
                    className={`flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                      added
                        ? "bg-emerald-600 text-white"
                        : !selectedSize
                        ? "bg-[#9B7A92]/30 text-[#9B7A92] cursor-not-allowed"
                        : "bg-[#E91E8C] hover:bg-[#C4186F] text-white"
                    }`}>
                    {added ? "✓ Ajouté !" : <><ShoppingBag size={15} />Ajouter</>}
                  </motion.button>
                  <button onClick={() => toggleWishlist(product.id)}
                    className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center transition-colors ${
                      isWishlisted
                        ? "border-[#E91E8C] bg-[#E91E8C]/10 text-[#E91E8C]"
                        : "border-[rgba(26,26,26,0.15)] text-[#9B7A92]"
                    }`}>
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                </div>

                <button onClick={() => { onFullView(product); onClose(); }}
                  className="text-[#E91E8C] text-sm font-medium flex items-center justify-center gap-1 hover:underline">
                  Voir la fiche complète <ExternalLink size={13} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
