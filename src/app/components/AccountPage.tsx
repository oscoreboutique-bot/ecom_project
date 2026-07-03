import { useState } from "react";
import { Package, Heart, MapPin, Bell, Award, Clock, CheckCircle2, Truck, AlertCircle, Download, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { useProducts } from "../context/ProductsContext";
import type { Product } from "../data/products";

type AccountPageProps = {
  onNavigate: (page: string) => void;
  onViewProduct: (product: Product) => void;
};

type OrderStatus = "Livré" | "En cours" | "Expédié" | "Annulé";

const mockOrders = [
  {
    id: "LB-00847291",
    date: "14 juin 2026",
    total: 28500,
    status: "Livré" as OrderStatus,
    items: [{ product: { id: "1", name: "Robe Wax Kente Premium", price: 28500, images: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=120&h=120&fit=crop"], brand: "Labootik", category: "robes", subcategory: "mariage", colors: [{ name: "Rose & Noir", hex: "#E91E8C" }], sizes: ["M"], rating: 4.7, reviewCount: 12, stock: 5, isNew: true, isPromo: false, description: "", composition: "", deliveryInfo: "", tags: ["mariage", "wax"] }, qty: 1, color: "Rose & Noir", size: "M" }],
  },
  {
    id: "LB-00847156",
    date: "2 juin 2026",
    total: 53500,
    status: "Expédié" as OrderStatus,
    items: [
      { product: { id: "3", name: "Collier Perles Krobo", price: 12500, images: ["https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=120&h=120&fit=crop"], brand: "Labootik", category: "bijoux", subcategory: "colliers", colors: [{ name: "Or naturel", hex: "#D4A017" }], sizes: ["Unique"], rating: 4.8, reviewCount: 28, stock: 12, isNew: false, isPromo: true, description: "", composition: "", deliveryInfo: "", tags: ["bijoux"] }, qty: 1, color: "Or naturel", size: "Unique" },
      { product: { id: "5", name: "Eau de Parfum 50ml", price: 12500, images: ["https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=120&h=120&fit=crop"], brand: "Labootik", category: "parfum", subcategory: "cosmetique", colors: [{ name: "50ml", hex: "#1A1A1A" }], sizes: ["50ml"], rating: 4.6, reviewCount: 8, stock: 22, isNew: false, isPromo: false, description: "", composition: "", deliveryInfo: "", tags: ["parfum"] }, qty: 1, color: "50ml", size: "50ml" },
    ],
  },
  {
    id: "LB-00846903",
    date: "18 mai 2026",
    total: 45000,
    status: "Livré" as OrderStatus,
    items: [{ product: { id: "2", name: "Boubou Brodé", price: 45000, images: ["https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=120&h=120&fit=crop"], brand: "Labootik", category: "boubou", subcategory: "traditionnel", colors: [{ name: "Terre & Beige", hex: "#8B2FC9" }], sizes: ["L"], rating: 4.7, reviewCount: 19, stock: 6, isNew: false, isPromo: false, description: "", composition: "", deliveryInfo: "", tags: ["boubou"] }, qty: 1, color: "Terre & Beige", size: "L" }],
  },
];

const statusConfig: Record<OrderStatus, { color: string; bg: string; icon: React.ElementType }> = {
  "Livré":    { color: "text-emerald-600", bg: "bg-emerald-50",      icon: CheckCircle2 },
  "En cours": { color: "text-[#E91E8C]",   bg: "bg-[#E91E8C]/10",    icon: Clock },
  "Expédié":  { color: "text-blue-600",    bg: "bg-blue-50",         icon: Truck },
  "Annulé":   { color: "text-red-500",     bg: "bg-red-50",          icon: AlertCircle },
};

const orderTimeline: Record<OrderStatus, { label: string; done: boolean }[]> = {
  "Livré":    [{ label: "Reçue", done: true }, { label: "Payée", done: true }, { label: "Préparation", done: true }, { label: "Expédié", done: true }, { label: "Livré", done: true }],
  "Expédié":  [{ label: "Reçue", done: true }, { label: "Payée", done: true }, { label: "Préparation", done: true }, { label: "Expédié", done: true }, { label: "Livré", done: false }],
  "En cours": [{ label: "Reçue", done: true }, { label: "Payée", done: true }, { label: "Préparation", done: false }, { label: "Expédié", done: false }, { label: "Livré", done: false }],
  "Annulé":   [{ label: "Reçue", done: true }, { label: "Annulé", done: true }],
};

type Tab = "orders" | "wishlist" | "addresses" | "notifications";

export function AccountPage({ onNavigate, onViewProduct }: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const { wishlist } = useCartStore();
  const { products } = useProducts();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "orders",        label: "Commandes", icon: Package },
    { id: "wishlist",      label: "Favoris",   icon: Heart },
    { id: "addresses",     label: "Adresses",  icon: MapPin },
    { id: "notifications", label: "Alertes",   icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      {/* Profile header */}
      <div className="bg-gradient-to-br from-[#1A1A1A] to-[#3A3A3A] text-white">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#E91E8C] rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{ fontFamily: "var(--font-display)" }}>
              A
            </div>
            <div className="flex-1">
              <h1 className="text-white" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}>
                Aminata Koné
              </h1>
              <p className="text-white/60 text-sm">aminata.kone@exemple.ci · Cocody, Abidjan</p>
              <p className="text-white/60 text-xs mt-0.5">Membre Labootik depuis mai 2024</p>
            </div>
            <button className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <LogOut size={16} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { label: "Commandes", value: String(mockOrders.length) },
              { label: "Points fidélité", value: "1 240" },
              { label: "Favoris", value: String(wishlist.length) },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4 text-center">
                <p className="text-white" style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 700 }}>{value}</p>
                <p className="text-white/60 text-xs">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 bg-[#D4A017]/20 border border-[#D4A017]/30 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#D4A017] rounded-xl flex items-center justify-center">
              <Award size={20} className="text-[#1A1A1A]" />
            </div>
            <div className="flex-1">
              <p className="text-[#D4A017] font-bold text-sm">Programme Fidélité Gold</p>
              <p className="text-white/70 text-xs">1 240 pts · Encore 760 pts pour le statut Platinum</p>
              <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#D4A017] rounded-full" style={{ width: "62%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[rgba(233,30,140,0.1)]">
        <div className="max-w-4xl mx-auto px-4 flex">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === id
                  ? "border-[#E91E8C] text-[#E91E8C]"
                  : "border-transparent text-[#9B7A92] hover:text-[#1A1A1A]"
              }`}>
              <Icon size={16} />
              <span className="hidden sm:block">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">

          {/* Orders */}
          {activeTab === "orders" && (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <h2 className="text-[#1A1A1A] font-bold text-lg mb-4">Mes commandes</h2>
              {mockOrders.map((order) => {
                const cfg = statusConfig[order.status];
                const StatusIcon = cfg.icon;
                const isExpanded = expandedOrder === order.id;
                const timeline = orderTimeline[order.status];
                return (
                  <div key={order.id} className="bg-white rounded-2xl border border-[rgba(233,30,140,0.08)] overflow-hidden">
                    <button onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                      className="w-full flex items-center gap-4 p-5 text-left hover:bg-[#FFF5FB] transition-colors">
                      <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                        <StatusIcon size={18} className={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[#E91E8C] font-mono font-bold text-sm">{order.id}</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-[#9B7A92] text-xs mt-0.5">{order.date} · {order.items.length} article{order.items.length > 1 ? "s" : ""}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-[#1A1A1A] font-bold">{formatPrice(order.total)}</p>
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-[rgba(233,30,140,0.08)]">
                          <div className="p-5 space-y-4">
                            {/* Timeline */}
                            <div className="flex items-center">
                              {timeline.map((step, i) => (
                                <div key={step.label} className="flex items-center flex-1 last:flex-none">
                                  <div className="flex flex-col items-center">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${
                                      step.done ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-[rgba(26,26,26,0.2)] text-[#9B7A92]"
                                    }`}>
                                      {step.done ? "✓" : i + 1}
                                    </div>
                                    <p className={`text-[9px] mt-1 text-center max-w-[52px] leading-tight ${step.done ? "text-emerald-600 font-semibold" : "text-[#9B7A92]"}`}>
                                      {step.label}
                                    </p>
                                  </div>
                                  {i < timeline.length - 1 && (
                                    <div className={`flex-1 h-0.5 mb-4 mx-0.5 ${i < timeline.filter(s => s.done).length - 1 ? "bg-emerald-500" : "bg-[rgba(26,26,26,0.1)]"}`} />
                                  )}
                                </div>
                              ))}
                            </div>

                            {/* Items */}
                            <div className="space-y-3">
                              {order.items.map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                  <img src={item.product.images[0]} alt={item.product.name}
                                    className="w-14 h-16 rounded-xl object-cover bg-[#FCE8F4]" />
                                  <div className="flex-1">
                                    <p className="text-[#1A1A1A] font-medium text-sm">{item.product.name}</p>
                                    <p className="text-[#9B7A92] text-xs">{item.color} · {item.size} · ×{item.qty}</p>
                                    <p className="text-[#E91E8C] font-bold text-sm">{formatPrice(item.product.price * item.qty)}</p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <div className="flex gap-3 flex-wrap">
                              {order.status === "Livré" && (
                                <button className="flex items-center gap-2 px-4 py-2 bg-[#FCE8F4] text-[#1A1A1A] rounded-xl text-sm font-medium hover:bg-[#E91E8C]/10 transition-colors">
                                  <Download size={14} />Facture PDF
                                </button>
                              )}
                              <button onClick={() => onViewProduct(order.items[0]!.product)}
                                className="px-4 py-2 bg-[#E91E8C] text-white rounded-xl text-sm font-medium hover:bg-[#C4186F] transition-colors">
                                Commander à nouveau
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* Wishlist */}
          {activeTab === "wishlist" && (
            <motion.div key="wishlist" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <h2 className="text-[#1A1A1A] font-bold text-lg mb-4">Mes Favoris ({wishlistProducts.length})</h2>
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">💝</div>
                  <p className="text-[#1A1A1A] font-semibold text-lg mb-2">Aucun favori pour l'instant</p>
                  <p className="text-[#9B7A92] text-sm mb-6">Clique sur le ❤️ sur un produit pour l'ajouter ici</p>
                  <button onClick={() => onNavigate("catalog")}
                    className="px-6 py-3 bg-[#E91E8C] text-white rounded-xl font-semibold hover:bg-[#C4186F] transition-colors">
                    Découvrir le catalogue
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                  {wishlistProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-[rgba(233,30,140,0.08)] hover:shadow-md transition-all">
                      <div className="aspect-[3/4] overflow-hidden bg-[#FCE8F4]">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <p className="text-[#1A1A1A] font-semibold text-sm line-clamp-2">{product.name}</p>
                        <p className="text-[#E91E8C] font-bold mt-1">{formatPrice(product.price)}</p>
                        <button onClick={() => onViewProduct(product)}
                          className="w-full mt-3 py-2 bg-[#E91E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#C4186F] transition-colors">
                          Voir le produit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Addresses */}
          {activeTab === "addresses" && (
            <motion.div key="addresses" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[#1A1A1A] font-bold text-lg">Mes Adresses</h2>
                <button className="px-4 py-2 bg-[#E91E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#C4186F] transition-colors">+ Ajouter</button>
              </div>
              {[
                { label: "Domicile", default: true, name: "Aminata Koné", address: "Résidence Les Palmiers, Bât. C - Appt 12", city: "Cocody Angré, Abidjan", phone: "+225 07 07 00 00 00" },
                { label: "Bureau", default: false, name: "Aminata Koné", address: "Immeuble NSIA, 4e étage, Plateau", city: "Plateau, Abidjan", phone: "+225 05 05 00 00 00" },
              ].map((addr) => (
                <div key={addr.label} className={`bg-white rounded-2xl p-5 border-2 transition-all ${addr.default ? "border-[#E91E8C]" : "border-[rgba(233,30,140,0.08)]"}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-[#E91E8C]" />
                      <span className="font-bold text-[#1A1A1A] text-sm">{addr.label}</span>
                      {addr.default && <span className="text-xs bg-[#E91E8C]/15 text-[#E91E8C] px-2 py-0.5 rounded-full font-semibold">Par défaut</span>}
                    </div>
                    <button className="text-[#9B7A92] hover:text-[#E91E8C] text-xs font-medium transition-colors">Modifier</button>
                  </div>
                  <p className="text-[#1A1A1A] font-medium text-sm">{addr.name}</p>
                  <p className="text-[#9B7A92] text-sm">{addr.address}</p>
                  <p className="text-[#9B7A92] text-sm">{addr.city}</p>
                  <p className="text-[#9B7A92] text-sm">{addr.phone}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <motion.div key="notifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <h2 className="text-[#1A1A1A] font-bold text-lg mb-4">Préférences de notifications</h2>
              {[
                { label: "Suivi de commande", desc: "Mises à jour statut de tes commandes", enabled: true },
                { label: "Promotions & soldes", desc: "Offres exclusives Labootik", enabled: true },
                { label: "Nouveautés catalogue", desc: "Nouvelles pièces en avant-première", enabled: false },
                { label: "Retour en stock", desc: "Alerte quand un favori revient disponible", enabled: true },
                { label: "Newsletter hebdo", desc: "Les tendances de Labootik chaque semaine", enabled: false },
              ].map((notif) => (
                <div key={notif.label} className="bg-white rounded-2xl p-5 border border-[rgba(233,30,140,0.08)] flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[#1A1A1A] font-semibold text-sm">{notif.label}</p>
                    <p className="text-[#9B7A92] text-xs mt-0.5">{notif.desc}</p>
                  </div>
                  <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${notif.enabled ? "bg-[#E91E8C]" : "bg-[#D1C9BE]"}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notif.enabled ? "translate-x-6" : "translate-x-1"}`} />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
