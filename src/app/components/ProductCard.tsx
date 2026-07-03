import { Heart, ShoppingBag, Star, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useCartStore } from "../store/cartStore";
import type { Product } from "../data/products";
import { formatPrice } from "../data/products";

type ProductCardProps = {
  product: Product;
  onView: (product: Product) => void;
};

export function ProductCard({ product, onView }: ProductCardProps) {
  const { addItem, toggleWishlist, wishlist } = useCartStore();
  const isWishlisted = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group bg-white rounded-2xl overflow-hidden border border-[rgba(26,15,0,0.06)] hover:shadow-xl hover:border-[rgba(232,96,10,0.2)] transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/4] bg-[#FCE8F4]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="bg-[#1A1A1A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
              Nouveau
            </span>
          )}
          {product.isPromo && discount > 0 && (
            <span className="bg-[#E91E8C] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {product.stock <= 3 && (
            <span className="bg-[#C0392B] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              Plus que {product.stock} !
            </span>
          )}
        </div>

        {/* Actions overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-lg transition-colors ${
              isWishlisted
                ? "bg-[#E91E8C] text-white"
                : "bg-white text-[#1A1A1A] hover:bg-[#E91E8C] hover:text-white"
            }`}
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => onView(product)}
            className="w-9 h-9 rounded-xl bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center shadow-lg transition-colors"
          >
            <Eye size={16} />
          </motion.button>
        </div>

        {/* Quick add */}
        <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() =>
              addItem(
                product,
                product.colors[0]?.name ?? "Unique",
                product.sizes[0] ?? "Unique"
              )
            }
            className="w-full bg-[#E91E8C] hover:bg-[#C4186F] text-white font-semibold py-3 flex items-center justify-center gap-2 text-sm transition-colors"
          >
            <ShoppingBag size={16} />
            Ajouter au panier
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[#9B7A92] text-xs font-medium uppercase tracking-wider">{product.brand}</p>
        <button onClick={() => onView(product)} className="block mt-1 text-left">
          <p className="text-[#1A1A1A] font-semibold text-sm line-clamp-2 hover:text-[#E91E8C] transition-colors leading-snug">
            {product.name}
          </p>
        </button>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                className={star <= Math.floor(product.rating) ? "text-[#D4A017]" : "text-[#E0D5C5]"}
                fill={star <= Math.floor(product.rating) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="text-[#9B7A92] text-xs">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-[#E91E8C] font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-[#9B7A92] text-sm line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        {/* Colors */}
        {product.colors.length > 1 && (
          <div className="flex gap-1.5 mt-2">
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                title={color.name}
                style={{ backgroundColor: color.hex }}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm ring-1 ring-[rgba(26,15,0,0.1)]"
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[#9B7A92] text-xs self-center">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
