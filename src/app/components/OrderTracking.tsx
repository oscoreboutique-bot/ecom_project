import { useState, useEffect } from "react";
import { ChevronLeft, Package, Truck, CheckCircle2, MapPin, Phone, Clock, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type OrderTrackingProps = {
  onBack: () => void;
};

type TrackingEvent = {
  time: string;
  label: string;
  location: string;
  done: boolean;
  active: boolean;
};

const MOCK_ORDERS = [
  { id: "LB-00847156", client: "Aminata Koné", status: "En transit", eta: "Aujourd'hui avant 18h" },
  { id: "LB-00847291", client: "Aminata Koné", status: "Livré", eta: "Livré le 14 juin" },
];

function generateTimeline(status: string): TrackingEvent[] {
  const base: TrackingEvent[] = [
    { time: "10 juin 09:14", label: "Commande confirmée", location: "La Bootik — Cocody Danga", done: true, active: false },
    { time: "10 juin 10:32", label: "Paiement validé", location: "CinetPay — Orange Money", done: true, active: false },
    { time: "11 juin 08:15", label: "Préparation en cours", location: "Entrepôt La Bootik", done: true, active: false },
    { time: "11 juin 14:20", label: "Colis expédié", location: "Cocody Danga → Yopougon", done: status !== "En attente", active: false },
    { time: "12 juin 11:45", label: "En transit", location: "Hub logistique Marcory", done: status === "Livré" || status === "En transit", active: status === "En transit" },
    { time: "Estimé 18h00", label: "Livraison prévue", location: "Cocody Angré — chez vous", done: status === "Livré", active: false },
  ];
  return base;
}

export function OrderTracking({ onBack }: OrderTrackingProps) {
  const [orderRef, setOrderRef] = useState("LB-00847156");
  const [inputRef, setInputRef] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(MOCK_ORDERS[0]!);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Simulate real-time polling
  useEffect(() => {
    const id = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastRefresh(new Date());
    }, 1200);
  };

  const handleSearch = () => {
    const found = MOCK_ORDERS.find((o) => o.id === inputRef.toUpperCase());
    if (found) {
      setSelectedOrder(found);
      setOrderRef(found.id);
    }
  };

  const timeline = generateTimeline(selectedOrder.status);
  const activeStep = timeline.findIndex((t) => t.active);
  const doneCount = timeline.filter((t) => t.done).length;

  const statusColor =
    selectedOrder.status === "Livré"
      ? "text-[#1A1A1A] bg-[#1A1A1A]/10"
      : selectedOrder.status === "En transit"
      ? "text-blue-600 bg-blue-50"
      : "text-[#E91E8C] bg-[#E91E8C]/10";

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      {/* Header */}
      <div className="bg-[#1A1A1A] text-white px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-5 text-sm"
          >
            <ChevronLeft size={16} />
            Retour
          </button>
          <h1
            className="text-white mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 700 }}
          >
            Suivi de commande
          </h1>
          <div className="flex gap-2">
            <input
              value={inputRef}
              onChange={(e) => setInputRef(e.target.value)}
              placeholder="Référence commande (ex: LB-00847156)"
              className="flex-1 px-4 py-3 rounded-xl bg-white/15 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/20 text-sm"
            />
            <button
              onClick={handleSearch}
              className="px-5 py-3 bg-[#E91E8C] hover:bg-[#C4186F] text-white rounded-xl font-semibold text-sm transition-colors"
            >
              Chercher
            </button>
          </div>
          <div className="mt-3 flex gap-2">
            {MOCK_ORDERS.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOrder(o)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  selectedOrder.id === o.id
                    ? "bg-white text-[#1A1A1A] border-white font-bold"
                    : "border-white/30 text-white/70 hover:border-white/60"
                }`}
              >
                {o.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Order card */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[#E91E8C] font-mono font-bold text-lg">{selectedOrder.id}</p>
              <p className="text-[#9B7A92] text-sm">{selectedOrder.client}</p>
            </div>
            <div className="text-right">
              <span className={`text-sm font-bold px-3 py-1.5 rounded-full ${statusColor}`}>
                {selectedOrder.status}
              </span>
              <p className="text-[#1A1A1A] text-xs font-semibold mt-2 flex items-center gap-1 justify-end">
                <Clock size={11} />
                {selectedOrder.eta}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-[#9B7A92] mb-2">
              <span>Progression</span>
              <span>{doneCount}/{timeline.length} étapes</span>
            </div>
            <div className="h-2 bg-[#FCE8F4] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(doneCount / timeline.length) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-[#E91E8C] rounded-full"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#9B7A92]">
            <span>Mise à jour : {lastRefresh.toLocaleTimeString("fr-CI", { hour: "2-digit", minute: "2-digit" })}</span>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1 hover:text-[#E91E8C] transition-colors"
            >
              <motion.div animate={{ rotate: refreshing ? 360 : 0 }} transition={{ duration: 0.8 }}>
                <RefreshCw size={12} />
              </motion.div>
              Actualiser
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <h3 className="text-[#1A1A1A] font-bold mb-5 flex items-center gap-2">
            <Package size={18} className="text-[#E91E8C]" />
            Historique de livraison
          </h3>
          <div className="space-y-0">
            {timeline.map((event, i) => {
              const isLast = i === timeline.length - 1;
              return (
                <div key={i} className="flex gap-4">
                  {/* Indicator */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all ${
                        event.done
                          ? event.active
                            ? "bg-[#E91E8C] border-[#E91E8C] shadow-lg shadow-[#E91E8C]/30"
                            : "bg-[#1A1A1A] border-[#1A1A1A]"
                          : "bg-white border-[rgba(26,15,0,0.15)]"
                      }`}
                    >
                      {event.done ? (
                        event.active ? (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <Truck size={14} className="text-white" />
                          </motion.div>
                        ) : (
                          <CheckCircle2 size={14} className="text-white" />
                        )
                      ) : (
                        <div className="w-2 h-2 bg-[rgba(26,15,0,0.2)] rounded-full" />
                      )}
                    </motion.div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-12 transition-colors ${
                          event.done ? "bg-[#1A1A1A]" : "bg-[rgba(26,15,0,0.1)]"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`pb-8 ${isLast ? "pb-0" : ""}`}>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <p
                        className={`font-semibold text-sm ${
                          event.active
                            ? "text-[#E91E8C]"
                            : event.done
                            ? "text-[#1A1A1A]"
                            : "text-[#9B7A92]"
                        }`}
                      >
                        {event.label}
                        {event.active && (
                          <span className="ml-2 text-xs bg-[#E91E8C]/15 text-[#E91E8C] px-2 py-0.5 rounded-full font-medium">
                            En cours
                          </span>
                        )}
                      </p>
                      <p className="text-[#9B7A92] text-xs mt-0.5 flex items-center gap-1">
                        <MapPin size={10} />
                        {event.location}
                      </p>
                      <p className="text-[#9B7A92] text-xs mt-0.5 flex items-center gap-1">
                        <Clock size={10} />
                        {event.time}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery info */}
        <div className="bg-[#FCE8F4] rounded-2xl p-5 space-y-3">
          <h3 className="text-[#1A1A1A] font-bold flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-[#E91E8C]" />
            Adresse de livraison
          </h3>
          <div className="text-[#9B7A92] text-sm space-y-1">
            <p className="text-[#1A1A1A] font-semibold">Aminata Koné</p>
            <p>Résidence Les Palmiers, Bât. C - Appt 12</p>
            <p>Cocody Angré, Abidjan</p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-[rgba(26,15,0,0.08)]">
            <Phone size={14} className="text-[#E91E8C]" />
            <span className="text-[#9B7A92] text-xs">Livreur : Koffi A. — +225 07 45 XX XX XX</span>
          </div>
        </div>

        {/* Help */}
        <div className="bg-[#1A1A1A] text-white rounded-2xl p-5 text-center">
          <p className="font-semibold mb-1">Un problème avec ta livraison ?</p>
          <p className="text-white/70 text-sm mb-4">Notre équipe répond en moins de 5 minutes sur WhatsApp</p>
          <a
            href="https://wa.me/2250707000000"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#1FA855] transition-colors"
          >
            💬 Contacter le support
          </a>
        </div>
      </div>
    </div>
  );
}
