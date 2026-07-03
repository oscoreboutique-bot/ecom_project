import { useState, useEffect, useMemo } from "react";
import { ArrowRight, Star, Truck, Shield, RefreshCw, Headphones, ChevronLeft, ChevronRight, Sparkles, Package } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { categories, testimonials, formatPrice, getCategoryCounts } from "../data/products";
import { ProductCard } from "./ProductCard";
import { useProducts } from "../context/ProductsContext";
import type { Product } from "../data/products";

const img = (filename: string) => `/src/imports/kids_bags/${filename}`;

type HomePageProps = {
  onNavigate: (page: string, data?: unknown) => void;
  onViewProduct: (product: Product) => void;
};

const banners = [
  {
    id: 1,
    title: "Des Sacs pour\nVos Petits Champions",
    subtitle: "Cartables, sacs à dos, trolleys — tout pour que votre enfant arrive à l'école en beauté !",
    cta: "Voir la collection",
    image: img("724376242_1545825960571420_3269164450115240525_n.jpg"),
    bg: "from-[#1A1A1A]/70 to-transparent",
    badge: " Nouvelle rentrée 2026 ",
  },
  {
    id: 2,
    title: "Trolleys & Bagages\nPour Voyager Léger",
    subtitle: "Roues 360°, design fun, résistance garantie — vos enfants adorent voyager !",
    cta: "Voir les trolleys",
    image: img("720959710_1542837937536889_6739292912691379260_n.jpg"),
    bg: "from-[#1A1A1A]/70 to-transparent",
    badge: " Livraison rapide",
  },
  {
    id: 3,
    title: "Sacs de Sport\n& Loisirs",
    subtitle: "Football, danse, natation — un sac adapté à chaque activité de votre enfant.",
    cta: "Explorer les sacs sport",
    image: img("724139248_1545396210614395_3392936288436701569_n.jpg"),
    bg: "from-[#1A1A1A]/70 to-transparent",
    badge: " Spécial activités",
  },
];

function CountdownTimer() {
  const [time, setTime] = useState({ h: 5, m: 47, s: 23 });
  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => {
        let { h, m, s } = t;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="flex items-center gap-2">
      {[{ label: "h", val: time.h }, { label: "min", val: time.m }, { label: "sec", val: time.s }].map(
        ({ label, val }, i) => (
          <div key={label} className="flex items-center gap-2">
            {i > 0 && <span className="text-[#E91E8C] font-bold text-lg">:</span>}
            <div className="text-center">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={val}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="bg-[#1A1A1A] text-white rounded-lg px-2.5 py-1 min-w-[2.5rem] text-center font-mono font-bold text-lg"
                >
                  {pad(val)}
                </motion.div>
              </AnimatePresence>
              <p className="text-[#9B7A92] text-[10px] mt-0.5 uppercase tracking-wide">{label}</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function HomePage({ onNavigate, onViewProduct }: HomePageProps) {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const { products } = useProducts();
  const categoryCounts = useMemo(() => getCategoryCounts(products), [products]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => setCurrentBanner((c) => (c + 1) % banners.length), 5000);
    return () => clearInterval(id);
  }, [autoPlay]);

  const promoProducts = products.filter((p) => p.isPromo).slice(0, 4);
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* HERO BANNER */}
      <section
        className="relative overflow-hidden"
        onMouseEnter={() => setAutoPlay(false)}
        onMouseLeave={() => setAutoPlay(true)}
      >
        <div className="relative h-[480px] md:h-[560px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <img
                src={banners[currentBanner].image}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${banners[currentBanner].bg}`} />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-24">
            <div className="max-w-xl">
              <motion.span
                key={`badge-${currentBanner}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1.5 bg-[#E91E8C]/90 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4"
              >
                <Sparkles size={12} />
                {banners[currentBanner].badge}
              </motion.span>
              <motion.h1
                key={`title-${currentBanner}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white leading-tight mb-3 whitespace-pre-line"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {banners[currentBanner].title}
              </motion.h1>
              <motion.p
                key={`sub-${currentBanner}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white/80 text-base mb-6 max-w-sm"
              >
                {banners[currentBanner].subtitle}
              </motion.p>
              <motion.button
                key={`cta-${currentBanner}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                onClick={() => onNavigate("catalog")}
                className="bg-[#E91E8C] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#C2185B] transition-colors flex items-center gap-2 shadow-lg"
              >
                {banners[currentBanner].cta} <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>

          {/* Navigation boutons */}
          <button
            onClick={() => setCurrentBanner((c) => (c - 1 + banners.length) % banners.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 backdrop-blur-sm transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setCurrentBanner((c) => (c + 1) % banners.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 backdrop-blur-sm transition"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentBanner(i)}
                className={`rounded-full transition-all ${i === currentBanner ? "w-6 h-2 bg-[#E91E8C]" : "w-2 h-2 bg-white/50"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="bg-white border-y border-[rgba(233,30,140,0.1)] py-5">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck size={20} />, title: "Livraison rapide", desc: "Abidjan sous 24h" },
            { icon: <Shield size={20} />, title: "Qualité garantie", desc: "Produits testés & certifiés" },
            { icon: <RefreshCw size={20} />, title: "Retour 7 jours", desc: "Satisfait ou remboursé" },
            { icon: <Headphones size={20} />, title: "Support 7j/7", desc: "WhatsApp & téléphone" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3 p-3">
              <div className="text-[#E91E8C] bg-[#FCE8F4] rounded-xl p-2.5 flex-shrink-0">{item.icon}</div>
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A]">{item.title}</p>
                <p className="text-xs text-[#9B7A92]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-display)" }}>
              Nos Catégories
            </h2>
            <p className="text-sm text-[#9B7A92] mt-1">Trouvez le sac parfait selon l'âge de votre enfant</p>
          </div>
          <button
            onClick={() => onNavigate("catalog")}
            className="text-[#E91E8C] text-sm font-semibold flex items-center gap-1 hover:underline"
          >
            Tout voir <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ y: -4 }}
              onClick={() => onNavigate("catalog")}
              className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-[rgba(233,30,140,0.08)] bg-white"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
                <span className="absolute top-2 right-2 text-xl">{cat.icon}</span>
              </div>
              <div className="p-2.5 text-left">
                <p className="text-xs font-semibold text-[#1A1A1A] leading-tight">{cat.name}</p>
                <p className="text-[10px] text-[#9B7A92] mt-0.5">{categoryCounts[cat.id] ?? 0} articles</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* PROMO FLASH */}
      <section className="py-10 px-4 bg-gradient-to-r from-[#1A1A1A] to-[#2d1a2e]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-[#E91E8C] text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                   PROMO FLASH
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
                Offres Spéciales
              </h2>
              <p className="text-white/60 text-sm mt-1">Sacs en promotion — stocks limités !</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/60 text-sm">Se termine dans</span>
              <CountdownTimer />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {promoProducts.map((product) => (
              <ProductCard key={product.id} product={product} onView={onViewProduct} />
            ))}
          </div>
          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate("catalog")}
              className="border border-white/30 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/10 transition"
            >
              Voir toutes les promos
            </button>
          </div>
        </div>
      </section>

      {/* NOUVELLES ARRIVÉES */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-display)" }}>
              Nouvelles Arrivées ✨
            </h2>
            <p className="text-sm text-[#9B7A92] mt-1">Les derniers sacs ajoutés à notre collection</p>
          </div>
          <button
            onClick={() => onNavigate("catalog")}
            className="text-[#E91E8C] text-sm font-semibold flex items-center gap-1 hover:underline"
          >
            Tout voir <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} onView={onViewProduct} />
          ))}
        </div>
      </section>

      {/* BANNER INTERMÉDIAIRE */}
      <section className="px-4 max-w-7xl mx-auto mb-12">
        <div className="relative rounded-3xl overflow-hidden h-52 md:h-64">
          <img
            src={img("723085209_1542848127535870_6427635258463750500_n.jpg")}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E91E8C]/80 to-[#D4A017]/60" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <span className="text-white/80 text-sm font-medium mb-2">🍱 Spécial Repas Scolaire</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-display)" }}>
              Sacs Goûter & Lunch Bags
            </h3>
            <p className="text-white/80 text-sm mb-5 max-w-sm">
              Isothermes, colorés, sans BPA — gardez les repas de vos enfants frais et savoureux.
            </p>
            <button
              onClick={() => onNavigate("catalog")}
              className="bg-white text-[#E91E8C] px-6 py-2.5 rounded-xl font-semibold hover:bg-[#FCE8F4] transition flex items-center gap-2"
            >
              Découvrir <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-12 px-4 bg-[#FCE8F4]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-display)" }}>
                Nos Meilleures Ventes 
              </h2>
              <p className="text-sm text-[#9B7A92] mt-1">Les sacs préférés des familles ivoiriennes</p>
            </div>
            <button
              onClick={() => onNavigate("catalog")}
              className="text-[#E91E8C] text-sm font-semibold flex items-center gap-1 hover:underline"
            >
              Tout voir <ArrowRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} onView={onViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[#1A1A1A]" style={{ fontFamily: "var(--font-display)" }}>
            Ce que disent les parents 
          </h2>
          <p className="text-sm text-[#9B7A92] mt-2">Des milliers de familles nous font confiance</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[rgba(233,30,140,0.08)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#E91E8C] text-white flex items-center justify-center font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1A1A]">{t.name}</p>
                  <p className="text-xs text-[#9B7A92]">{t.location}</p>
                </div>
              </div>
              <div className="flex mb-2">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={13} className="text-[#D4A017] fill-[#D4A017]" />
                ))}
              </div>
              <p className="text-sm text-[#555] leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-14 px-4 bg-gradient-to-br from-[#E91E8C] to-[#C2185B] text-center">
        <Package size={40} className="text-white/80 mx-auto mb-4" />
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-display)" }}>
          Trouvez le Sac Idéal pour Votre Enfant
        </h2>
        <p className="text-white/80 mb-6 max-w-md mx-auto">
          Plus de 100 modèles disponibles. Livraison rapide à Abidjan et partout en Côte d'Ivoire.
        </p>
        <button
          onClick={() => onNavigate("catalog")}
          className="bg-white text-[#E91E8C] px-8 py-3 rounded-xl font-bold hover:bg-[#FCE8F4] transition shadow-lg"
        >
          Explorer le Catalogue 
        </button>
      </section>
    </div>
  );
}
