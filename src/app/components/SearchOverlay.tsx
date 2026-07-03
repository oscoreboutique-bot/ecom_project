import { useState, useRef, useEffect } from "react";
import { Search, X, TrendingUp, Clock, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductsContext";
import type { Product } from "../data/products";

type SearchOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
  onViewProduct: (product: Product) => void;
  onGoToCatalog: (query: string) => void;
};

const TRENDING = ["Robe wax mariage", "Tissu Vlisco", "Collier Krobo", "Boubou cérémonie", "Sac raphia"];
const RECENT = ["Sandales cuir", "Ensemble bogolan", "Bijoux or"];

export function SearchOverlay({ isOpen, onClose, onViewProduct, onGoToCatalog }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 80);
    else setQuery("");
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const { products } = useProducts();

  const results = query.length >= 2
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.includes(query.toLowerCase()))
      )
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-2xl mx-auto mt-16 mx-4 bg-[#FFF5FB] rounded-3xl shadow-2xl overflow-hidden"
            style={{ margin: "4rem 1rem 0" }}
          >
            {/* Input */}
            <div className="flex items-center gap-3 p-5 border-b border-[rgba(26,15,0,0.08)]">
              <Search size={20} className="text-[#E91E8C] flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && query.trim()) { onGoToCatalog(query); onClose(); }
                }}
                placeholder="Cherche un article, une marque, un tissu..."
                className="flex-1 bg-transparent text-[#1A1A1A] text-lg placeholder:text-[#9B7A92] focus:outline-none"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-[#9B7A92] hover:text-[#1A1A1A]">
                  <X size={18} />
                </button>
              )}
              <button onClick={onClose} className="text-[#9B7A92] text-sm font-medium">Annuler</button>
            </div>

            <div className="p-5 max-h-[68vh] overflow-y-auto">
              {results.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide">
                      {results.length} résultat{results.length > 1 ? "s" : ""}
                    </p>
                    <button
                      onClick={() => { onGoToCatalog(query); onClose(); }}
                      className="text-[#E91E8C] text-xs font-semibold flex items-center gap-1"
                    >
                      Voir tout <ArrowRight size={12} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {results.slice(0, 6).map((product) => (
                      <motion.button
                        key={product.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => { onViewProduct(product); onClose(); }}
                        className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-[#FCE8F4] transition-colors text-left"
                      >
                        <img src={product.images[0]} alt={product.name} className="w-14 h-16 rounded-xl object-cover bg-[#FCE8F4] flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[#1A1A1A] font-semibold text-sm line-clamp-1">{product.name}</p>
                          <p className="text-[#9B7A92] text-xs">{product.brand}</p>
                          <p className="text-[#E91E8C] font-bold text-sm mt-0.5">{formatPrice(product.price)}</p>
                        </div>
                        {product.isPromo && (
                          <span className="bg-[#E91E8C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Promo</span>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ) : query.length >= 2 ? (
                <div className="text-center py-8">
                  <p className="text-3xl mb-3">🔍</p>
                  <p className="text-[#1A1A1A] font-semibold">Aucun résultat pour « {query} »</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp size={14} className="text-[#E91E8C]" />
                      <p className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide">Recherches populaires</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {TRENDING.map((term) => (
                        <button key={term} onClick={() => setQuery(term)}
                          className="px-3 py-1.5 rounded-full bg-[#E91E8C]/10 text-[#E91E8C] text-sm font-medium hover:bg-[#E91E8C] hover:text-white transition-colors">
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Clock size={14} className="text-[#9B7A92]" />
                      <p className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide">Récents</p>
                    </div>
                    {RECENT.map((term) => (
                      <button key={term} onClick={() => setQuery(term)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#FCE8F4] text-left">
                        <Clock size={14} className="text-[#9B7A92]" />
                        <span className="text-[#1A1A1A] text-sm">{term}</span>
                        <ArrowRight size={13} className="ml-auto text-[#9B7A92]" />
                      </button>
                    ))}
                  </div>
                  <div>
                    <p className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide mb-3">⭐ Coups de cœur</p>
                    <div className="grid grid-cols-3 gap-3">
                      {products.slice(0, 3).map((product) => (
                        <button key={product.id} onClick={() => { onViewProduct(product); onClose(); }}
                          className="rounded-2xl overflow-hidden border border-[rgba(26,15,0,0.06)] hover:shadow-md transition-all text-left">
                          <img src={product.images[0]} alt={product.name} className="w-full aspect-square object-cover bg-[#FCE8F4]" />
                          <div className="p-2">
                            <p className="text-[#1A1A1A] text-xs font-semibold line-clamp-1">{product.name}</p>
                            <p className="text-[#E91E8C] text-xs font-bold">{formatPrice(product.price)}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
