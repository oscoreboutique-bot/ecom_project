import { useState } from "react";
import {
  Search, Filter, Eye, Edit, Mail, ChevronDown, ChevronRight,
  CheckCircle2, Truck, Clock, XCircle, Package, RefreshCw, Download
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "../data/products";

// verified Unsplash helper
const u = (id: string, w = 600, h = 750) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format`;

type OrderStatus = "Nouvelle" | "Confirmée" | "En préparation" | "Expédiée" | "Livrée" | "Annulée" | "Remboursée";

type Order = {
  id: string;
  client: { name: string; email: string; phone: string };
  items: { name: string; qty: number; price: number; image: string }[];
  total: number;
  shipping: number;
  status: OrderStatus;
  payment: string;
  date: string;
  address: string;
  note?: string;
};

const STATUSES: OrderStatus[] = ["Nouvelle", "Confirmée", "En préparation", "Expédiée", "Livrée", "Annulée", "Remboursée"];

const statusConfig: Record<OrderStatus, { color: string; bg: string; icon: React.ElementType }> = {
  Nouvelle:          { color: "text-blue-600",      bg: "bg-blue-50",          icon: Package },
  Confirmée:         { color: "text-[#D4A017]",     bg: "bg-[#D4A017]/10",     icon: CheckCircle2 },
  "En préparation":  { color: "text-[#E91E8C]",     bg: "bg-[#E91E8C]/10",     icon: RefreshCw },
  Expédiée:          { color: "text-purple-600",    bg: "bg-purple-50",        icon: Truck },
  Livrée:            { color: "text-emerald-600",   bg: "bg-emerald-50",       icon: CheckCircle2 },
  Annulée:           { color: "text-red-500",       bg: "bg-red-50",           icon: XCircle },
  Remboursée:        { color: "text-gray-500",      bg: "bg-gray-50",          icon: RefreshCw },
};

const mockOrders: Order[] = [
  {
    id: "LB-00847295",
    client: { name: "Aminata Koné", email: "aminata@exemple.ci", phone: "+225 07 12 34 56 78" },
    items: [
      { name: "Robe Wax Kente Premium", qty: 1, price: 28500, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=120&h=120&fit=crop" },
      { name: "Collier Perles Krobo", qty: 2, price: 12500, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=120&h=120&fit=crop" },
    ],
    total: 53500, shipping: 0, status: "Nouvelle", payment: "Orange Money",
    date: "Aujourd'hui 16:24", address: "Cocody Angré, Bât. C Appt 12",
    note: "Livrer avant 18h si possible",
  },
  {
    id: "LB-00847294",
    client: { name: "Kofi Asante", email: "kofi@exemple.ci", phone: "+225 05 98 76 54 32" },
    items: [{ name: "Boubou Brodé Grand Boubou", qty: 1, price: 52000, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=120&h=120&fit=crop" }],
    total: 52000, shipping: 1500, status: "En préparation", payment: "Wave",
    date: "Aujourd'hui 14:10", address: "Plateau, Rue des Banques",
  },
  {
    id: "LB-00847293",
    client: { name: "Fatou Diallo", email: "fatou@exemple.ci", phone: "+225 07 55 44 33 22" },
    items: [{ name: "Sac Raphia Dorée", qty: 1, price: 18900, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=120&h=120&fit=crop" }],
    total: 18900, shipping: 0, status: "Expédiée", payment: "MTN MoMo",
    date: "Hier 18:45", address: "Yopougon Selmer",
  },
  {
    id: "LB-00847292",
    client: { name: "Mariam Coulibaly", email: "mariam@exemple.ci", phone: "+225 01 22 33 44 55" },
    items: [
      { name: "Ensemble Bogolan Chic", qty: 1, price: 45000, image: "https://images.unsplash.com/photo-1495121605193-b116b5b9c5d9?w=120&h=120&fit=crop" },
      { name: "Sandales Cuir Tressé", qty: 1, price: 22000, image: "https://images.unsplash.com/photo-1495121605193-b116b5b9c5d9?w=120&h=120&fit=crop" },
    ],
    total: 67000, shipping: 0, status: "Livrée", payment: "Carte bancaire",
    date: "16 juin", address: "Bouaké, Quartier Commercial",
  },
  {
    id: "LB-00847291",
    client: { name: "Awa Traoré", email: "awa@exemple.ci", phone: "+225 07 88 77 66 55" },
    items: [{ name: "Tissu Wax Hollandais 6 yards", qty: 2, price: 35000, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=120&h=120&fit=crop" }],
    total: 70000, shipping: 0, status: "Confirmée", payment: "Moov Money",
    date: "15 juin", address: "Abobo Pk18",
  },
  {
    id: "LB-00847290",
    client: { name: "Ibrahim Sanogo", email: "ibrahim@exemple.ci", phone: "+225 05 11 22 33 44" },
    items: [{ name: "Bracelet Homme Cuir & Acier", qty: 3, price: 8500, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=120&h=120&fit=crop" }],
    total: 25500, shipping: 1500, status: "Annulée", payment: "Orange Money",
    date: "14 juin", address: "Marcory Zone 4",
    note: "Client indisponible pour la livraison",
  },
];

const TIMELINE_STEPS: OrderStatus[] = ["Nouvelle", "Confirmée", "En préparation", "Expédiée", "Livrée"];

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "Toutes">("Toutes");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingStatus, setEditingStatus] = useState<{ id: string; current: OrderStatus } | null>(null);

  const filtered = orders.filter((o) => {
    const matchSearch =
      !search ||
      o.id.includes(search.toUpperCase()) ||
      o.client.name.toLowerCase().includes(search.toLowerCase()) ||
      o.client.phone.includes(search);
    const matchStatus = filterStatus === "Toutes" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
    setEditingStatus(null);
  };

  const statusCounts = STATUSES.reduce((acc, s) => {
    acc[s] = orders.filter((o) => o.status === s).length;
    return acc;
  }, {} as Record<OrderStatus, number>);

  const todayRevenue = orders
    .filter((o) => o.date.includes("Aujourd'hui") && o.status !== "Annulée")
    .reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Commandes aujourd'hui", value: orders.filter(o => o.date.includes("Aujourd'hui")).length, color: "#E91E8C" },
          { label: "Revenus du jour", value: formatPrice(todayRevenue), color: "#1A1A1A" },
          { label: "En attente de traitement", value: statusCounts["Nouvelle"] + statusCounts["Confirmée"], color: "#D4A017" },
          { label: "En livraison", value: statusCounts["Expédiée"], color: "#8B2FC9" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 border border-[rgba(26,15,0,0.06)]">
            <p className="text-[#9B7A92] text-xs mb-1">{label}</p>
            <p className="font-bold text-lg leading-tight" style={{ color, fontFamily: "var(--font-display)" }}>
              {typeof value === "number" ? value : value}
            </p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Référence, nom client, téléphone..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[rgba(26,15,0,0.1)] text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-[rgba(26,15,0,0.15)] rounded-xl text-sm text-[#9B7A92] hover:text-[#E91E8C] hover:border-[#E91E8C]/40 transition-colors bg-white">
          <Download size={14} />
          Exporter
        </button>
      </div>

      {/* Status filter pills */}
      <div className="flex gap-2 flex-wrap">
        {(["Toutes", ...STATUSES] as const).map((s) => {
          const count = s === "Toutes" ? orders.length : statusCounts[s];
          const cfg = s !== "Toutes" ? statusConfig[s] : null;
          return (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                filterStatus === s
                  ? "bg-[#E91E8C] text-white border-[#E91E8C]"
                  : "bg-white text-[#9B7A92] border-[rgba(26,15,0,0.1)] hover:border-[#E91E8C]/40"
              }`}
            >
              {s}
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${filterStatus === s ? "bg-white/20" : "bg-[#FCE8F4]"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((order) => {
            const cfg = statusConfig[order.status];
            const StatusIcon = cfg.icon;
            const isExpanded = expandedId === order.id;
            const activeStepIdx = TIMELINE_STEPS.indexOf(order.status);

            return (
              <motion.div
                key={order.id}
                layout
                className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] overflow-hidden hover:border-[rgba(232,96,10,0.15)] transition-colors"
              >
                {/* Header row */}
                <div className="flex items-center gap-4 p-5">
                  <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                    <StatusIcon size={18} className={cfg.color} />
                  </div>

                  <div className="flex-1 min-w-0 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-1">
                    <div>
                      <p className="text-[#E91E8C] font-mono font-bold text-sm">{order.id}</p>
                      <p className="text-[#9B7A92] text-xs">{order.date}</p>
                    </div>
                    <div>
                      <p className="text-[#1A1A1A] font-semibold text-sm truncate">{order.client.name}</p>
                      <p className="text-[#9B7A92] text-xs">{order.client.phone}</p>
                    </div>
                    <div className="hidden md:block">
                      <p className="text-[#1A1A1A] font-bold">{formatPrice(order.total)}</p>
                      <p className="text-[#9B7A92] text-xs">{order.payment}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setEditingStatus({ id: order.id, current: order.status })}
                      className="text-[#9B7A92] hover:text-[#1A1A1A] transition-colors p-1"
                      title="Changer le statut"
                    >
                      <Edit size={15} />
                    </button>
                    <button className="text-[#9B7A92] hover:text-[#1A7BDB] transition-colors p-1" title="Envoyer email">
                      <Mail size={15} />
                    </button>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                      className={`text-[#9B7A92] hover:text-[#1A1A1A] transition-all p-1 ${isExpanded ? "rotate-90" : ""}`}
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-[rgba(26,15,0,0.06)]"
                    >
                      <div className="p-5 grid md:grid-cols-2 gap-6">
                        {/* Items */}
                        <div>
                          <h4 className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide mb-3">Articles commandés</h4>
                          <div className="space-y-2">
                            {order.items.map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <img src={item.image} alt={item.name} className="w-12 h-14 rounded-xl object-cover bg-[#FCE8F4] flex-shrink-0" />
                                <div className="flex-1">
                                  <p className="text-[#1A1A1A] font-medium text-sm line-clamp-1">{item.name}</p>
                                  <p className="text-[#9B7A92] text-xs">×{item.qty}</p>
                                </div>
                                <p className="text-[#E91E8C] font-bold text-sm flex-shrink-0">{formatPrice(item.price * item.qty)}</p>
                              </div>
                            ))}
                            <div className="border-t border-[rgba(26,15,0,0.06)] pt-2 space-y-1">
                              <div className="flex justify-between text-xs text-[#9B7A92]">
                                <span>Livraison</span>
                                <span>{order.shipping === 0 ? "Gratuite" : formatPrice(order.shipping)}</span>
                              </div>
                              <div className="flex justify-between font-bold text-sm">
                                <span className="text-[#1A1A1A]">Total</span>
                                <span className="text-[#E91E8C]">{formatPrice(order.total)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Client + Timeline */}
                        <div className="space-y-4">
                          {/* Client info */}
                          <div>
                            <h4 className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide mb-2">Client</h4>
                            <div className="bg-[#FCE8F4] rounded-xl p-3 space-y-1 text-sm">
                              <p className="text-[#1A1A1A] font-semibold">{order.client.name}</p>
                              <p className="text-[#9B7A92]">{order.client.email}</p>
                              <p className="text-[#9B7A92]">{order.client.phone}</p>
                              <p className="text-[#9B7A92] text-xs">{order.address}</p>
                              {order.note && (
                                <p className="text-[#E91E8C] text-xs italic">📝 {order.note}</p>
                              )}
                            </div>
                          </div>

                          {/* Progress timeline */}
                          {!["Annulée", "Remboursée"].includes(order.status) && (
                            <div>
                              <h4 className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide mb-2">Progression</h4>
                              <div className="flex items-center">
                                {TIMELINE_STEPS.map((step, i) => {
                                  const done = i <= activeStepIdx;
                                  const active = i === activeStepIdx;
                                  return (
                                    <div key={step} className="flex items-center flex-1 last:flex-none">
                                      <div className="flex flex-col items-center">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${
                                          done ? "bg-[#1A1A1A] border-[#1A1A1A] text-white" : "bg-white border-[rgba(26,15,0,0.2)] text-[#9B7A92]"
                                        } ${active ? "ring-2 ring-[#E91E8C]/30" : ""}`}>
                                          {done ? "✓" : i + 1}
                                        </div>
                                        <p className={`text-[9px] mt-1 text-center max-w-[48px] leading-tight ${done ? "text-[#1A1A1A] font-semibold" : "text-[#9B7A92]"}`}>
                                          {step}
                                        </p>
                                      </div>
                                      {i < TIMELINE_STEPS.length - 1 && (
                                        <div className={`flex-1 h-0.5 mb-4 mx-0.5 ${i < activeStepIdx ? "bg-[#1A1A1A]" : "bg-[rgba(26,15,0,0.1)]"}`} />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="flex gap-2 flex-wrap">
                            {order.status === "Nouvelle" && (
                              <button
                                onClick={() => updateStatus(order.id, "Confirmée")}
                                className="px-3 py-2 bg-[#1A1A1A] text-white rounded-xl text-xs font-semibold hover:bg-[#154030] transition-colors"
                              >
                                ✓ Confirmer
                              </button>
                            )}
                            {order.status === "Confirmée" && (
                              <button
                                onClick={() => updateStatus(order.id, "En préparation")}
                                className="px-3 py-2 bg-[#E91E8C] text-white rounded-xl text-xs font-semibold hover:bg-[#C4186F] transition-colors"
                              >
                                🔄 Préparer
                              </button>
                            )}
                            {order.status === "En préparation" && (
                              <button
                                onClick={() => updateStatus(order.id, "Expédiée")}
                                className="px-3 py-2 bg-purple-600 text-white rounded-xl text-xs font-semibold hover:bg-purple-700 transition-colors"
                              >
                                🚚 Expédier
                              </button>
                            )}
                            {order.status === "Expédiée" && (
                              <button
                                onClick={() => updateStatus(order.id, "Livrée")}
                                className="px-3 py-2 bg-[#1A1A1A] text-white rounded-xl text-xs font-semibold"
                              >
                                ✅ Marquer livré
                              </button>
                            )}
                            <button className="px-3 py-2 border border-[rgba(26,15,0,0.15)] rounded-xl text-xs text-[#9B7A92] hover:text-[#1A1A1A] transition-colors flex items-center gap-1">
                              <Mail size={12} />
                              Email client
                            </button>
                            <button className="px-3 py-2 border border-[rgba(26,15,0,0.15)] rounded-xl text-xs text-[#9B7A92] hover:text-[#1A1A1A] transition-colors flex items-center gap-1">
                              <Download size={12} />
                              Facture
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-[rgba(26,15,0,0.06)]">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-[#1A1A1A] font-semibold">Aucune commande trouvée</p>
            <p className="text-[#9B7A92] text-sm mt-1">Modifie les filtres de recherche</p>
          </div>
        )}
      </div>

      {/* Status editor modal */}
      <AnimatePresence>
        {editingStatus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setEditingStatus(null)} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-[#FFF5FB] rounded-3xl shadow-2xl w-full max-w-sm p-6"
            >
              <h3 className="text-[#1A1A1A] font-bold text-lg mb-1" style={{ fontFamily: "var(--font-display)" }}>
                Changer le statut
              </h3>
              <p className="text-[#9B7A92] text-sm mb-4">Commande {editingStatus.id}</p>
              <div className="space-y-2">
                {STATUSES.map((s) => {
                  const cfg = statusConfig[s];
                  const StatusIcon = cfg.icon;
                  return (
                    <button
                      key={s}
                      onClick={() => updateStatus(editingStatus.id, s)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${
                        editingStatus.current === s
                          ? "border-[#E91E8C] bg-[#E91E8C]/5"
                          : "border-[rgba(26,15,0,0.06)] hover:border-[rgba(26,15,0,0.15)]"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center`}>
                        <StatusIcon size={15} className={cfg.color} />
                      </div>
                      <span className="text-[#1A1A1A] font-medium text-sm">{s}</span>
                      {editingStatus.current === s && (
                        <span className="ml-auto text-[#E91E8C] font-bold text-xs">Actuel</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setEditingStatus(null)}
                className="w-full mt-4 py-3 border border-[rgba(26,15,0,0.1)] rounded-xl text-[#9B7A92] text-sm hover:text-[#1A1A1A] transition-colors"
              >
                Annuler
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
