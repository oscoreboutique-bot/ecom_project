import { useState, useMemo } from "react";
import { SlidersHorizontal, Search, Grid3X3, List, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { categories, formatPrice, getCategoryCounts } from "../data/products";
import { ProductCard } from "./ProductCard";
import { useProducts } from "../context/ProductsContext";
import type { Product } from "../data/products";

type CatalogPageProps = {
  onViewProduct: (product: Product) => void;
};

const sortOptions = [
  { value: "popular", label: "Les plus populaires" },
  { value: "newest", label: "Nouveautés d'abord" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "rating", label: "Mieux notés" },
];

export function CatalogPage({ onViewProduct }: CatalogPageProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [onlyPromo, setOnlyPromo] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { products } = useProducts();
  const categoryCounts = useMemo(() => getCategoryCounts(products), [products]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.brand.toLowerCase().includes(search.toLowerCase()) ||
          p.tags.some((t) => t.includes(search.toLowerCase()))
      );
    }
    if (selectedCategory !== "all") result = result.filter((p) => p.category === selectedCategory);
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (onlyPromo) result = result.filter((p) => p.isPromo);
    if (onlyNew) result = result.filter((p) => p.isNew);

    switch (sortBy) {
      case "newest":
        result = result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "price-asc":
        result = result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = result.sort((a, b) => b.rating - a.rating);
        break;
    }
    return result;
  }, [search, selectedCategory, priceRange, onlyPromo, onlyNew, sortBy]);

  const FiltersPanel = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-[#1A1A1A] font-semibold mb-3 text-sm uppercase tracking-wide">Catégories</h3>
        <div className="space-y-1">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
              selectedCategory === "all"
                ? "bg-[#E91E8C]/15 text-[#E91E8C] font-semibold"
                : "text-[#1A1A1A] hover:bg-[#FCE8F4]"
            }`}
          >
            <span> Tout le catalogue</span>
            <span className="text-[#9B7A92] text-xs">{products.length}</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                selectedCategory === cat.id
                  ? "bg-[#E91E8C]/15 text-[#E91E8C] font-semibold"
                  : "text-[#1A1A1A] hover:bg-[#FCE8F4]"
              }`}
            >
              <span>
                {cat.icon} {cat.name}
              </span>
              <span className="text-[#9B7A92] text-xs">{categoryCounts[cat.id] ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-[#1A1A1A] font-semibold mb-3 text-sm uppercase tracking-wide">Prix</h3>
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={100000}
            step={1000}
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="w-full accent-[#E91E8C]"
          />
          <div className="flex justify-between text-xs text-[#9B7A92]">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div>
        <h3 className="text-[#1A1A1A] font-semibold mb-3 text-sm uppercase tracking-wide">Filtres</h3>
        <div className="space-y-2">
          {[
            { label: "En promotion", value: onlyPromo, setter: setOnlyPromo },
            { label: "Nouveautés", value: onlyNew, setter: setOnlyNew },
          ].map(({ label, value, setter }) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => setter(!value)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  value
                    ? "bg-[#E91E8C] border-[#E91E8C]"
                    : "border-[rgba(26,15,0,0.2)] group-hover:border-[#E91E8C]"
                }`}
              >
                {value && <span className="text-white text-[10px]">✓</span>}
              </div>
              <span className="text-[#1A1A1A] text-sm">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setSearch("");
          setSelectedCategory("all");
          setPriceRange([0, 100000]);
          setOnlyPromo(false);
          setOnlyNew(false);
          setSortBy("popular");
        }}
        className="w-full py-2.5 border border-[rgba(26,15,0,0.15)] rounded-xl text-sm text-[#9B7A92] hover:border-[#E91E8C] hover:text-[#E91E8C] transition-colors"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1
            className="text-white mb-2"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}
          >
            Catalogue Labootik
          </h1>
          <p className="text-white/70">
            {filtered.length} articles disponibles · Sacs & Bagages Enfants
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 mb-6 items-center">
          <div className="relative flex-1 min-w-48">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un sac, une marque..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[rgba(26,15,0,0.1)] text-sm text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X size={14} className="text-[#9B7A92]" />
              </button>
            )}
          </div>

          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[rgba(26,15,0,0.15)] text-sm font-medium text-[#1A1A1A] hover:border-[#E91E8C] hover:text-[#E91E8C] transition-colors bg-white"
          >
            <SlidersHorizontal size={16} />
            Filtres
          </button>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-8 py-2.5 rounded-xl border border-[rgba(26,15,0,0.1)] bg-white text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B7A92] pointer-events-none" />
          </div>

          <div className="flex gap-1 bg-white rounded-xl border border-[rgba(26,15,0,0.1)] p-1">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[#E91E8C] text-white" : "text-[#9B7A92] hover:text-[#1A1A1A]"}`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-[#E91E8C] text-white" : "text-[#9B7A92] hover:text-[#1A1A1A]"}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)] sticky top-24">
              <FiltersPanel />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <p
                  className="text-[#1A1A1A] mb-2"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600 }}
                >
                  Aucun produit trouvé
                </p>
                <p className="text-[#9B7A92] text-sm">Essaie d'autres mots-clés ou réinitialise les filtres</p>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5"
                    : "space-y-4"
                }
              >
                <AnimatePresence>
                  {filtered.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      {viewMode === "grid" ? (
                        <ProductCard product={product} onView={onViewProduct} />
                      ) : (
                        <div className="flex gap-5 bg-white rounded-2xl p-5 border border-[rgba(26,15,0,0.06)] hover:shadow-md transition-all">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-28 h-36 rounded-xl object-cover flex-shrink-0 bg-[#FCE8F4]"
                          />
                          <div className="flex-1">
                            <p className="text-[#9B7A92] text-xs font-medium uppercase tracking-wide">{product.brand}</p>
                            <button onClick={() => onViewProduct(product)}>
                              <p className="text-[#1A1A1A] font-semibold mt-1 hover:text-[#E91E8C] transition-colors">
                                {product.name}
                              </p>
                            </button>
                            <p className="text-[#9B7A92] text-sm mt-2 line-clamp-2">{product.description}</p>
                            <div className="flex items-center justify-between mt-4">
                              <span className="text-[#E91E8C] font-bold text-lg">{formatPrice(product.price)}</span>
                              <button
                                onClick={() => onViewProduct(product)}
                                className="px-4 py-2 bg-[#E91E8C] text-white rounded-lg text-sm font-medium hover:bg-[#C4186F] transition-colors"
                              >
                                Voir le produit
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters drawer */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-[#FFF5FB] flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-[rgba(26,15,0,0.1)]">
                <span
                  className="font-bold text-[#1A1A1A]"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}
                >
                  Filtres
                </span>
                <button onClick={() => setFiltersOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <FiltersPanel />
              </div>
              <div className="p-5 border-t border-[rgba(26,15,0,0.1)]">
                <button
                  onClick={() => setFiltersOpen(false)}
                  className="w-full bg-[#E91E8C] text-white font-semibold py-3.5 rounded-xl hover:bg-[#C4186F] transition-colors"
                >
                  Voir {filtered.length} résultats
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
