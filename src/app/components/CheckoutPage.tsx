import { useState } from "react";
import { ChevronLeft, CreditCard, Smartphone, Package, CheckCircle2, Lock, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "../store/cartStore";
import { formatPrice } from "../data/products";

type CheckoutPageProps = {
  onBack: () => void;
};

type Step = "cart" | "infos" | "paiement" | "confirmation";

const steps: { id: Step; label: string }[] = [
  { id: "cart", label: "Panier" },
  { id: "infos", label: "Livraison" },
  { id: "paiement", label: "Paiement" },
  { id: "confirmation", label: "Confirmation" },
];

const paymentMethods = [
  { id: "orange", label: "Orange Money", icon: "🟠", color: "#FF7900", description: "Numéro Orange CI" },
  { id: "mtn", label: "MTN MoMo", icon: "🟡", color: "#FFCB00", description: "Numéro MTN CI" },
  { id: "wave", label: "Wave", icon: "🔵", color: "#1A7BDB", description: "Compte Wave" },
  { id: "moov", label: "Moov Money", icon: "🟢", color: "#00A651", description: "Numéro Moov CI" },
  { id: "card", label: "Carte bancaire", icon: "💳", color: "#1A1A1A", description: "Visa / Mastercard" },
  { id: "cash", label: "À la livraison", icon: "💵", color: "#9B7A92", description: "Payer à réception" },
];

export function CheckoutPage({ onBack }: CheckoutPageProps) {
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>("infos");
  const [paymentMethod, setPaymentMethod] = useState("orange");
  const [orderRef, setOrderRef] = useState("");

  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    telephone: "",
    email: "",
    quartier: "",
    commune: "Cocody",
    instructions: "",
  });

  const communes = ["Abobo", "Adjamé", "Attécoubé", "Cocody", "Koumassi", "Marcory", "Plateau", "Port-Bouët", "Treichville", "Yopougon"];

  const subtotal = total();
  const shipping = subtotal >= 50000 ? 0 : 1500;
  const grandTotal = subtotal + shipping;

  const handleConfirm = () => {
    const ref = "LB-" + Date.now().toString().slice(-8);
    setOrderRef(ref);
    setStep("confirmation");
    clearCart();
  };

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  if (step === "confirmation") {
    return (
      <div className="min-h-screen bg-[#FFF5FB] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-[#1A1A1A] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={48} className="text-white" />
          </motion.div>
          <h1
            className="text-[#1A1A1A] mb-3"
            style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 700 }}
          >
            Commande confirmée !
          </h1>
          <p className="text-[#9B7A92] mb-6 leading-relaxed">
            Merci {form.prenom} ! Ta commande <strong className="text-[#E91E8C]">{orderRef}</strong> a été reçue.
            Tu recevras une confirmation par SMS et WhatsApp dans les prochaines minutes.
          </p>

          <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)] text-left mb-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-[#9B7A92] text-sm">Référence</span>
              <span className="text-[#E91E8C] font-bold">{orderRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9B7A92] text-sm">Livraison estimée</span>
              <span className="text-[#1A1A1A] font-semibold text-sm">24-48h ouvrables</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9B7A92] text-sm">Paiement</span>
              <span className="text-[#1A1A1A] font-semibold text-sm">
                {paymentMethods.find((m) => m.id === paymentMethod)?.label}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[rgba(26,15,0,0.08)]">
              <span className="text-[#1A1A1A] font-bold">Total payé</span>
              <span className="text-[#E91E8C] font-bold">{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={onBack}
              className="w-full bg-[#E91E8C] hover:bg-[#C4186F] text-white font-semibold py-4 rounded-xl transition-colors"
            >
              Continuer mes achats
            </button>
            <p className="text-[#9B7A92] text-xs">
              Des questions ? Contacte-nous sur WhatsApp : <strong>+225 07 07 00 00 00</strong>
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      {/* Header */}
      <div className="bg-white border-b border-[rgba(26,15,0,0.08)] px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button onClick={onBack} className="text-[#9B7A92] hover:text-[#E91E8C] transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div
            className="text-[#1A1A1A] font-bold"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}
          >
            La Bootik
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <Lock size={13} className="text-[#1A1A1A]" />
            <span className="text-[#1A1A1A] text-xs font-medium">Paiement sécurisé</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white border-b border-[rgba(26,15,0,0.06)] px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2">
            {steps.slice(1).map((s, i) => {
              const sIdx = i + 1;
              const cIdx = steps.findIndex((st) => st.id === step);
              const done = cIdx > sIdx;
              const active = cIdx === sIdx;
              return (
                <div key={s.id} className="flex items-center gap-2 flex-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        done
                          ? "bg-[#1A1A1A] text-white"
                          : active
                          ? "bg-[#E91E8C] text-white"
                          : "bg-[#FCE8F4] text-[#9B7A92]"
                      }`}
                    >
                      {done ? "✓" : sIdx}
                    </div>
                    <span
                      className={`text-sm font-medium hidden sm:block ${
                        active ? "text-[#E91E8C]" : done ? "text-[#1A1A1A]" : "text-[#9B7A92]"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < steps.length - 2 && <div className="flex-1 h-px bg-[rgba(26,15,0,0.1)]" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-[1fr_360px] gap-8">
        {/* Main content */}
        <div>
          <AnimatePresence mode="wait">
            {step === "infos" && (
              <motion.div
                key="infos"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2
                  className="text-[#1A1A1A]"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}
                >
                  Informations de livraison
                </h2>

                <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)] space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: "prenom", label: "Prénom", placeholder: "Aminata" },
                      { key: "nom", label: "Nom", placeholder: "Koné" },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key}>
                        <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">{label} *</label>
                        <input
                          value={form[key as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                          placeholder={placeholder}
                          className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Téléphone *</label>
                      <input
                        value={form.telephone}
                        onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                        placeholder="+225 07 00 00 00 00"
                        className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Email</label>
                      <input
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="aminata@exemple.ci"
                        className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Commune *</label>
                      <select
                        value={form.commune}
                        onChange={(e) => setForm({ ...form, commune: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                      >
                        {communes.map((c) => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Quartier *</label>
                      <input
                        value={form.quartier}
                        onChange={(e) => setForm({ ...form, quartier: e.target.value })}
                        placeholder="Angré, Danga, Riviera..."
                        className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Instructions de livraison</label>
                    <textarea
                      value={form.instructions}
                      onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                      placeholder="Immeuble, couleur de la maison, repère..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm resize-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep("paiement")}
                  disabled={!form.prenom || !form.telephone || !form.quartier}
                  className="w-full bg-[#E91E8C] hover:bg-[#C4186F] disabled:bg-[#9B7A92]/40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  Continuer vers le paiement
                  <ChevronRight size={18} />
                </button>
              </motion.div>
            )}

            {step === "paiement" && (
              <motion.div
                key="paiement"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setStep("infos")}
                    className="text-[#9B7A92] hover:text-[#E91E8C] transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <h2
                    className="text-[#1A1A1A]"
                    style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}
                  >
                    Choisir le mode de paiement
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        paymentMethod === method.id
                          ? "border-[#E91E8C] bg-[#E91E8C]/8"
                          : "border-[rgba(26,15,0,0.1)] bg-white hover:border-[#E91E8C]/40"
                      }`}
                    >
                      <div className="text-2xl mb-2">{method.icon}</div>
                      <p className="text-[#1A1A1A] font-semibold text-sm">{method.label}</p>
                      <p className="text-[#9B7A92] text-xs mt-0.5">{method.description}</p>
                    </button>
                  ))}
                </div>

                {paymentMethod !== "cash" && paymentMethod !== "card" && (
                  <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)]">
                    <p className="text-[#1A1A1A] font-semibold mb-3">
                      Numéro {paymentMethods.find((m) => m.id === paymentMethod)?.label}
                    </p>
                    <input
                      placeholder="+225 XX XX XX XX XX"
                      className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm"
                    />
                    <p className="text-[#9B7A92] text-xs mt-2">
                      Tu recevras une demande de paiement après confirmation
                    </p>
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)] space-y-4">
                    <div>
                      <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Numéro de carte</label>
                      <input
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">Expiration</label>
                        <input placeholder="MM/AA" className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm" />
                      </div>
                      <div>
                        <label className="text-[#1A1A1A] text-sm font-semibold block mb-1.5">CVV</label>
                        <input placeholder="123" className="w-full px-4 py-3 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 text-sm" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#9B7A92]">
                      <Lock size={12} className="text-[#1A1A1A]" />
                      Chiffrement SSL 256-bit · Propulsé par CinetPay
                    </div>
                  </div>
                )}

                <button
                  onClick={handleConfirm}
                  className="w-full bg-[#E91E8C] hover:bg-[#C4186F] text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Lock size={16} />
                  Confirmer et payer {formatPrice(grandTotal)}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] overflow-hidden sticky top-24">
            <div className="p-5 border-b border-[rgba(26,15,0,0.06)]">
              <h3 className="text-[#1A1A1A] font-bold">Récapitulatif ({items.length} article{items.length > 1 ? "s" : ""})</h3>
            </div>
            <div className="p-5 space-y-4 max-h-72 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-20 rounded-lg object-cover bg-[#FCE8F4]"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#E91E8C] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#1A1A1A] font-medium text-sm line-clamp-2 leading-snug">{item.product.name}</p>
                    <p className="text-[#9B7A92] text-xs mt-0.5">{item.selectedColor} · {item.selectedSize}</p>
                    <p className="text-[#E91E8C] font-bold text-sm mt-1">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 border-t border-[rgba(26,15,0,0.06)] space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9B7A92]">Sous-total</span>
                <span className="text-[#1A1A1A] font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9B7A92]">Livraison</span>
                <span className={shipping === 0 ? "text-[#1A1A1A] font-semibold" : "text-[#1A1A1A] font-medium"}>
                  {shipping === 0 ? "Gratuite 🎉" : formatPrice(shipping)}
                </span>
              </div>
              <div className="h-px bg-[rgba(26,15,0,0.08)]" />
              <div className="flex justify-between">
                <span className="font-bold text-[#1A1A1A]">Total</span>
                <span
                  className="text-[#E91E8C]"
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700 }}
                >
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
