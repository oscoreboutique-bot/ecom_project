import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "../store/cartStore";
import { formatPrice } from "../data/products";

type CartDrawerProps = {
  onCheckout: () => void;
};

export function CartDrawer({ onCheckout }: CartDrawerProps) {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, count } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 250 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FFF5FB] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[rgba(26,15,0,0.1)]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#E91E8C]" size={22} />
                <h2
                  className="text-[#1A1A1A]"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 700 }}
                >
                  Mon Panier
                </h2>
                {count() > 0 && (
                  <span className="bg-[#E91E8C] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    {count()}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-[#E91E8C]/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-8">
                  <div className="w-20 h-20 rounded-full bg-[#FCE8F4] flex items-center justify-center">
                    <ShoppingBag size={36} className="text-[#9B7A92]" />
                  </div>
                  <div>
                    <p
                      className="text-[#1A1A1A]"
                      style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600 }}
                    >
                      Ton panier est vide
                    </p>
                    <p className="text-[#9B7A92] text-sm mt-1">Découvre nos articles et ajoute tes favoris !</p>
                  </div>
                  <button
                    onClick={closeCart}
                    className="px-6 py-3 bg-[#E91E8C] text-white rounded-xl font-medium hover:bg-[#C4186F] transition-colors"
                  >
                    Continuer mes achats
                  </button>
                </div>
              ) : (
                <div className="p-4 space-y-4">
                  <AnimatePresence>
                    {items.map((item, idx) => (
                      <motion.div
                        key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm border border-[rgba(26,15,0,0.06)]"
                      >
                        <div className="w-20 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-[#FCE8F4]">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[#1A1A1A] font-semibold text-sm line-clamp-2 leading-snug">
                            {item.product.name}
                          </p>
                          <p className="text-[#9B7A92] text-xs mt-0.5">
                            {item.selectedColor} • {item.selectedSize}
                          </p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 bg-[#FCE8F4] rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.selectedColor,
                                    item.selectedSize,
                                    item.quantity - 1
                                  )
                                }
                                className="w-8 h-8 flex items-center justify-center hover:text-[#E91E8C] transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.selectedColor,
                                    item.selectedSize,
                                    item.quantity + 1
                                  )
                                }
                                className="w-8 h-8 flex items-center justify-center hover:text-[#E91E8C] transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[#E91E8C] font-bold text-sm">
                                {formatPrice(item.product.price * item.quantity)}
                              </span>
                              <button
                                onClick={() =>
                                  removeItem(item.product.id, item.selectedColor, item.selectedSize)
                                }
                                className="text-[#9B7A92] hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[rgba(26,15,0,0.1)] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#9B7A92]">Sous-total</span>
                  <span className="font-semibold text-[#1A1A1A]">{formatPrice(total())}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9B7A92]">Livraison</span>
                  <span className="text-[#1A1A1A] font-medium text-sm">
                    {total() >= 50000 ? "Gratuite " : "Calculée à la commande"}
                  </span>
                </div>
                <div className="h-px bg-[rgba(26,15,0,0.1)]" />
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1A1A1A] text-lg">Total</span>
                  <span
                    className="text-[#E91E8C]"
                    style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700 }}
                  >
                    {formatPrice(total())}
                  </span>
                </div>
                {total() < 50000 && (
                  <div className="bg-[#D4A017]/15 rounded-xl p-3 text-sm text-[#8A5900]">
                    💡 Plus que{" "}
                    <strong>{formatPrice(50000 - total())}</strong> pour la livraison gratuite !
                  </div>
                )}
                <button
                  onClick={() => { closeCart(); onCheckout(); }}
                  className="w-full bg-[#E91E8C] hover:bg-[#C4186F] text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  Commander maintenant
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={closeCart}
                  className="w-full border border-[rgba(26,15,0,0.15)] text-[#1A1A1A] font-medium py-3 rounded-xl hover:bg-[#FCE8F4] transition-colors text-sm"
                >
                  Continuer mes achats
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
