import { useState } from "react";
import { Heart, ShoppingBag, Star, ChevronLeft, Truck, Shield, RefreshCw, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { ProductCard } from "./ProductCard";
import { useProducts } from "../context/ProductsContext";

type ProductDetailPageProps = {
  product: Product;
  onBack: () => void;
  onViewProduct: (product: Product) => void;
};

export function ProductDetailPage({ product, onBack, onViewProduct }: ProductDetailPageProps) {
  const { addItem, toggleWishlist, wishlist } = useCartStore();
  const { products } = useProducts();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "Unique");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "composition" | "livraison">("desc");
  const [addedFeedback, setAddedFeedback] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedColor, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#9B7A92] hover:text-[#E91E8C] transition-colors mb-6 text-sm font-medium"
        >
          <ChevronLeft size={16} />
          Retour au catalogue
        </button>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#FCE8F4]"
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isPromo && discount > 0 && (
                <div className="absolute top-4 left-4 bg-[#E91E8C] text-white font-bold px-3 py-1.5 rounded-xl">
                  -{discount}%
                </div>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-xl shadow-lg flex items-center justify-center transition-colors ${
                  isWishlisted ? "bg-[#E91E8C] text-white" : "bg-white text-[#1A1A1A] hover:bg-[#E91E8C] hover:text-white"
                }`}
              >
                <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </motion.div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-[#E91E8C]" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[#E91E8C] font-semibold text-sm uppercase tracking-wide">{product.brand}</p>
                <h1
                  className="text-[#1A1A1A] mt-1"
                  style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, lineHeight: 1.2 }}
                >
                  {product.name}
                </h1>
              </div>
              <button
                className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#FCE8F4] text-[#9B7A92] transition-colors"
              >
                <Share2 size={18} />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={15}
                    className={s <= Math.floor(product.rating) ? "text-[#D4A017]" : "text-[#E0D5C5]"}
                    fill={s <= Math.floor(product.rating) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-[#1A1A1A] font-semibold text-sm">{product.rating}</span>
              <span className="text-[#9B7A92] text-sm">({product.reviewCount} avis)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span
                className="text-[#E91E8C]"
                style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700 }}
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[#9B7A92] text-lg line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            {/* Stock */}
            {product.stock <= 5 && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 mb-5 text-sm">
                <span className="text-red-500 font-bold">⚡</span>
                <span className="text-red-700 font-medium">Plus que {product.stock} en stock — commande vite !</span>
              </div>
            )}

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mb-5">
                <p className="text-[#1A1A1A] font-semibold text-sm mb-2.5">
                  Couleur : <span className="text-[#E91E8C]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      title={color.name}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-sm transition-all ${
                        selectedColor === color.name
                          ? "border-[#E91E8C] bg-[#E91E8C]/10 text-[#E91E8C] font-semibold"
                          : "border-[rgba(26,15,0,0.15)] text-[#1A1A1A] hover:border-[#E91E8C]/50"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: color.hex }}
                        className="w-4 h-4 rounded-full border border-[rgba(26,15,0,0.1)]"
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-[#1A1A1A] font-semibold text-sm mb-2.5">
                  Taille : {selectedSize ? <span className="text-[#E91E8C]">{selectedSize}</span> : <span className="text-[#9B7A92]">Sélectionne une taille</span>}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                        selectedSize === size
                          ? "border-[#E91E8C] bg-[#E91E8C] text-white"
                          : "border-[rgba(26,15,0,0.15)] text-[#1A1A1A] hover:border-[#E91E8C]/60"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex gap-3 mb-6">
              <div className="flex items-center bg-[#FCE8F4] rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#E91E8C] transition-colors"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-[#1A1A1A]">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#E91E8C] transition-colors"
                >
                  +
                </button>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className={`flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  !selectedSize
                    ? "bg-[#9B7A92]/30 text-[#9B7A92] cursor-not-allowed"
                    : addedFeedback
                    ? "bg-[#1A1A1A] text-white"
                    : "bg-[#E91E8C] hover:bg-[#C4186F] text-white"
                }`}
              >
                {addedFeedback ? (
                  <>✓ Ajouté au panier !</>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    {!selectedSize ? "Sélectionne une taille" : "Ajouter au panier"}
                  </>
                )}
              </motion.button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Truck, label: "Livraison\n24-48h" },
                { icon: Shield, label: "Paiement\nsécurisé" },
                { icon: RefreshCw, label: "Retours\n14 jours" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#FCE8F4] text-center"
                >
                  <Icon size={18} className="text-[#1A1A1A]" />
                  <p className="text-[#1A1A1A] text-xs font-medium leading-tight whitespace-pre-line">{label}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="border border-[rgba(26,15,0,0.1)] rounded-2xl overflow-hidden">
              <div className="flex border-b border-[rgba(26,15,0,0.1)]">
                {(["desc", "composition", "livraison"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? "bg-[#E91E8C]/10 text-[#E91E8C] border-b-2 border-[#E91E8C]"
                        : "text-[#9B7A92] hover:text-[#1A1A1A]"
                    }`}
                  >
                    {tab === "desc" ? "Description" : tab === "composition" ? "Composition" : "Livraison"}
                  </button>
                ))}
              </div>
              <div className="p-5 text-sm text-[#1A1A1A] leading-relaxed">
                {activeTab === "desc" && <p>{product.description}</p>}
                {activeTab === "composition" && <p>{product.composition}</p>}
                {activeTab === "livraison" && (
                  <div className="space-y-3">
                    <p>{product.deliveryInfo}</p>
                    <div className="bg-[#1A1A1A]/10 rounded-xl p-3 text-[#1A1A1A] text-xs">
                       Paiement accepté : Orange Money, MTN MoMo, Wave, Moov Money, cartes bancaires, paiement à la livraison
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#1A1A1A]" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}>
              Avis clients ({product.reviewCount})
            </h2>
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map((s) => <Star key={s} size={16} fill={s <= Math.floor(product.rating) ? "#D4A017" : "none"} className={s <= Math.floor(product.rating) ? "text-[#D4A017]" : "text-[#E0D5C5]"} />)}
              <span className="text-[#1A1A1A] font-bold ml-1">{product.rating}/5</span>
            </div>
          </div>
          <div className="bg-[#FCE8F4] rounded-2xl p-5 mb-6 grid md:grid-cols-2 gap-6 items-center">
            <div className="text-center">
              <p style={{ fontFamily: "var(--font-display)", fontSize: "3.5rem", fontWeight: 700 }} className="text-[#E91E8C] leading-none">{product.rating}</p>
              <div className="flex justify-center mt-2">
                {[1,2,3,4,5].map((s) => <Star key={s} size={18} fill={s <= Math.floor(product.rating) ? "#D4A017" : "none"} className={s <= Math.floor(product.rating) ? "text-[#D4A017]" : "text-[#E0D5C5]"} />)}
              </div>
              <p className="text-[#9B7A92] text-sm mt-1">{product.reviewCount} avis vérifiés</p>
            </div>
            <div className="space-y-2">
              {[5,4,3,2,1].map((stars) => {
                const pct = stars === 5 ? 68 : stars === 4 ? 22 : stars === 3 ? 7 : stars === 2 ? 2 : 1;
                return (
                  <div key={stars} className="flex items-center gap-2">
                    <span className="text-xs text-[#9B7A92] w-2">{stars}</span>
                    <Star size={10} fill="#D4A017" className="text-[#D4A017]" />
                    <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                      <div className="h-full bg-[#D4A017] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-[#9B7A92] w-7">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="space-y-4">
            {[
              { name: "Aminata K.", city: "Cocody",   rating: 5, date: "Il y a 3 jours",    text: "Vraiment magnifique ! La qualité est impeccable et la livraison a été très rapide. Je recommande à 100%." },
              { name: "Mariam D.", city: "Yopougon", rating: 5, date: "Il y a 1 semaine",   text: "J'adore cette pièce ! Les couleurs sont encore plus belles en vrai qu'en photo. Ma couturière était aussi impressionnée par la qualité." },
              { name: "Fatou T.",  city: "Bouaké",   rating: 4, date: "Il y a 2 semaines",  text: "Très beau produit, conforme à la description. Je retire une étoile car le colis a mis un jour de plus que prévu. Mais sinon parfait !" },
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-[rgba(26,15,0,0.06)]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-[#E91E8C] rounded-full flex items-center justify-center text-white font-bold text-sm">{review.name[0]}</div>
                    <div>
                      <p className="text-[#1A1A1A] font-semibold text-sm">{review.name}</p>
                      <p className="text-[#9B7A92] text-xs">{review.city} · {review.date}</p>
                    </div>
                  </div>
                  <div className="flex">{[1,2,3,4,5].map((s) => <Star key={s} size={12} fill={s <= review.rating ? "#D4A017" : "none"} className={s <= review.rating ? "text-[#D4A017]" : "text-[#E0D5C5]"} />)}</div>
                </div>
                <p className="text-[#1A1A1A] text-sm leading-relaxed">{review.text}</p>
                <p className="text-[#E91E8C] text-xs font-medium mt-3">✓ Achat vérifié</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2
              className="text-[#1A1A1A] mb-6"
              style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}
            >
              Tu pourrais aussi aimer
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onView={onViewProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
