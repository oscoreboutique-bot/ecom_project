import { useState, useEffect, useMemo } from "react";
import { Search, ShoppingBag, Heart, ChevronDown, Phone, MapPin, Lock } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { categories, getCategoryCounts } from "../data/products";
import { useProducts } from "../context/ProductsContext";
import { motion, AnimatePresence } from "motion/react";

const LOGO_URL = "/src/imports/678822812_1499629065191110_8189990996333752966_n-Photoroom.png";
const PINK = "#E91E8C";

type Page = "home" | "catalog" | "product" | "checkout" | "admin" | "login" | "account" | "blog" | "faq" | "tracking";

type NavbarProps = {
  currentPage: Page;
  onNavigate: (page: Page, data?: unknown) => void;
  onSearchOpen?: () => void;
};

export function Navbar({ currentPage, onNavigate, onSearchOpen }: NavbarProps) {
  const { count, toggleCart, wishlist } = useCartStore();
  const { products } = useProducts();
  const categoryCounts = useMemo(() => getCategoryCounts(products), [products]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinkClass = (active: boolean) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      active ? "text-[#E91E8C] bg-[#E91E8C]/10" : "text-[#1A1A1A] hover:text-[#E91E8C] hover:bg-[#E91E8C]/5"
    }`;

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#1A1A1A] text-white text-sm py-2 px-4 hidden md:flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5"><Phone size={13} />+225 07 69 68 80 06</span>
          <span className="flex items-center gap-1.5"><MapPin size={13} />Abidjan, CI </span>
        </div>
        <span> Livraison gratuite dès <strong>30 000 FCFA</strong> d'achat</span>
      </div>

      <header className={`sticky top-0 z-50 bg-white border-b border-[rgba(233,30,140,0.12)] transition-shadow duration-300 ${scrolled ? "shadow-md shadow-pink-100" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5 flex-shrink-0">
            <img src={LOGO_URL} alt="KidsBag CI" className="h-11 w-11 rounded-xl object-contain" />
            <div className="hidden sm:block">
              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 700, lineHeight: 1 }}>
                <span style={{ color: PINK }}>Labo</span>
                <span className="text-[#1A1A1A]">otik</span>
              </div>
              <div className="text-[10px] text-[#9B7A92] tracking-widest uppercase mt-0.5">
                Sacs & Bagages Enfants
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <button onClick={() => onNavigate("home")} className={navLinkClass(currentPage === "home")}>Accueil</button>

            <div className="relative group">
              <button className="px-4 py-2 rounded-lg text-sm font-medium text-[#1A1A1A] hover:text-[#E91E8C] hover:bg-[#E91E8C]/5 transition-colors flex items-center gap-1">
                Catalogue <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-[rgba(233,30,140,0.1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2">
                <button onClick={() => onNavigate("catalog")} className="w-full text-left px-3 py-2 rounded-xl text-sm text-[#1A1A1A] hover:bg-[#E91E8C]/10 hover:text-[#E91E8C] transition-colors font-semibold mb-1">
                   Tous les sacs
                </button>
                {categories.map((cat) => (
                  <button key={cat.id} onClick={() => onNavigate("catalog")}
                    className="w-full text-left px-3 py-2 rounded-xl text-sm text-[#1A1A1A] hover:bg-[#E91E8C]/10 hover:text-[#E91E8C] transition-colors flex items-center gap-2">
                    <span>{cat.icon}</span> {cat.name}
                    <span className="ml-auto text-[#9B7A92] text-xs">{categoryCounts[cat.id] ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => onNavigate("blog")} className={navLinkClass(currentPage === "blog")}>Blog</button>
            <button onClick={() => onNavigate("faq")} className={navLinkClass(currentPage === "faq")}>FAQ</button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {onSearchOpen && (
              <button onClick={onSearchOpen} className="p-2.5 rounded-xl hover:bg-[#E91E8C]/10 text-[#1A1A1A] hover:text-[#E91E8C] transition-colors">
                <Search size={20} />
              </button>
            )}
            <button onClick={() => onNavigate("account")} className="p-2.5 rounded-xl hover:bg-[#E91E8C]/10 transition-colors relative">
              <Heart size={20} className="text-[#1A1A1A]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#E91E8C] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button onClick={() => onNavigate("login")} className="p-2.5 rounded-xl hover:bg-[#E91E8C]/10 text-[#1A1A1A] hover:text-[#E91E8C] transition-colors">
              <Lock size={20} />
            </button>
            <button
              onClick={toggleCart}
              className="flex items-center gap-2 bg-[#E91E8C] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#C2185B] transition-colors relative"
            >
              <ShoppingBag size={18} />
              <span className="hidden sm:block">Panier</span>
              {count() > 0 && (
                <AnimatePresence>
                  <motion.span
                    key={count()}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-white text-[#E91E8C] text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                  >
                    {count()}
                  </motion.span>
                </AnimatePresence>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
