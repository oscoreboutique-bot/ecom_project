import { useState } from "react";
import { Plus, Edit, Trash2, Tag, Copy, Check, Search, ToggleLeft, ToggleRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "../data/products";

type Coupon = {
  id: string; code: string; type: "percent" | "fixed"; value: number;
  minOrder: number; usageCount: number; maxUsage: number; expiresAt: string;
  active: boolean; description: string;
};

const initial: Coupon[] = [
  { id: "1", code: "BIENVENUE10", type: "percent", value: 10, minOrder: 15000, usageCount: 142, maxUsage: 500, expiresAt: "2026-12-31", active: true, description: "Code de bienvenue — 1ère commande" },
  { id: "2", code: "ETE2026", type: "percent", value: 20, minOrder: 30000, usageCount: 89, maxUsage: 200, expiresAt: "2026-08-31", active: true, description: "Promotion soldes d'été" },
  { id: "3", code: "FIDELITE5K", type: "fixed", value: 5000, minOrder: 25000, usageCount: 34, maxUsage: 100, expiresAt: "2026-09-30", active: true, description: "Récompense programme fidélité" },
  { id: "4", code: "NOELSPE", type: "percent", value: 15, minOrder: 20000, usageCount: 210, maxUsage: 300, expiresAt: "2025-12-25", active: false, description: "Offre de Noël — expiré" },
];

export function AdminCoupons() {
  const [coupons, setCoupons] = useState<Coupon[]>(initial);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [form, setForm] = useState({ code: "", type: "percent" as "percent" | "fixed", value: "", minOrder: "", maxUsage: "", expiresAt: "", description: "" });

  const filtered = coupons.filter((c) => c.code.includes(search.toUpperCase()) || c.description.toLowerCase().includes(search.toLowerCase()));

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const addCoupon = () => {
    if (!form.code || !form.value) return;
    setCoupons((prev) => [{
      id: Date.now().toString(), code: form.code.toUpperCase(), type: form.type, value: Number(form.value),
      minOrder: Number(form.minOrder) || 0, usageCount: 0, maxUsage: Number(form.maxUsage) || 999,
      expiresAt: form.expiresAt || "2099-12-31", active: true, description: form.description,
    }, ...prev]);
    setForm({ code: "", type: "percent", value: "", minOrder: "", maxUsage: "", expiresAt: "", description: "" });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Coupons actifs", value: coupons.filter((c) => c.active).length.toString(), color: "#1A1A1A" },
          { label: "Utilisations totales", value: coupons.reduce((s, c) => s + c.usageCount, 0).toString(), color: "#E91E8C" },
          { label: "Code le plus utilisé", value: coupons.reduce((a, b) => a.usageCount > b.usageCount ? a : b).code, color: "#D4A017" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-[rgba(26,15,0,0.06)]">
            <p className="text-[#9B7A92] text-xs mb-1">{label}</p>
            <p className="font-bold" style={{ color, fontFamily: "var(--font-display)", fontSize: "1.3rem" }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-40">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un coupon..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-[rgba(26,15,0,0.1)] text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40" />
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2.5 bg-[#E91E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#C4186F] transition-colors">
          <Plus size={16} /> Nouveau coupon
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="bg-[#E91E8C]/10 border-2 border-[#E91E8C]/30 rounded-2xl p-6 space-y-4">
              <h3 className="text-[#E91E8C] font-bold flex items-center gap-2"><Tag size={16} /> Créer un coupon</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { key: "code", label: "Code *", placeholder: "PROMO20", mono: true },
                  { key: "value", label: `Valeur ${form.type === "percent" ? "(%)" : "(FCFA)"} *`, placeholder: "10", type: "number" },
                  { key: "minOrder", label: "Commande min. (FCFA)", placeholder: "15000", type: "number" },
                  { key: "maxUsage", label: "Max utilisations", placeholder: "100", type: "number" },
                  { key: "expiresAt", label: "Expiration", type: "date" },
                  { key: "description", label: "Description", placeholder: "Usage interne" },
                ].map(({ key, label, placeholder, type, mono }) => (
                  <div key={key}>
                    <label className="text-[#1A1A1A] text-xs font-semibold block mb-1.5">{label}</label>
                    <input type={type ?? "text"} value={form[key as keyof typeof form]} placeholder={placeholder}
                      onChange={(e) => setForm({ ...form, [key]: key === "code" ? e.target.value.toUpperCase() : e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-xl bg-white border border-[rgba(26,15,0,0.1)] text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40 ${mono ? "font-mono uppercase" : ""}`} />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <label className="text-[#1A1A1A] text-xs font-semibold">Type :</label>
                {(["percent", "fixed"] as const).map((t) => (
                  <button key={t} onClick={() => setForm({ ...form, type: t })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${form.type === t ? "bg-[#E91E8C] text-white" : "bg-white text-[#9B7A92] border border-[rgba(26,15,0,0.1)]"}`}>
                    {t === "percent" ? "Pourcentage (%)" : "Montant fixe (FCFA)"}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={addCoupon} className="px-5 py-2.5 bg-[#E91E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#C4186F] transition-colors">Créer</button>
                <button onClick={() => setShowForm(false)} className="px-5 py-2.5 border border-[rgba(26,15,0,0.15)] rounded-xl text-sm text-[#9B7A92] hover:text-[#1A1A1A]">Annuler</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(26,15,0,0.06)] bg-[#FFF5FB]">
                {["Code", "Réduction", "Min.", "Utilisations", "Expiration", "Actif", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-[#9B7A92] text-xs font-semibold uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-[rgba(26,15,0,0.04)] hover:bg-[#FFF5FB] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#1A1A1A] text-sm bg-[#FCE8F4] px-2.5 py-1 rounded-lg">{c.code}</span>
                      <button onClick={() => copyCode(c.code)} className="text-[#9B7A92] hover:text-[#E91E8C] transition-colors">
                        {copied === c.code ? <Check size={14} className="text-[#1A1A1A]" /> : <Copy size={14} />}
                      </button>
                    </div>
                    <p className="text-[#9B7A92] text-xs mt-0.5">{c.description}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-bold text-sm ${c.type === "percent" ? "text-[#E91E8C]" : "text-[#1A1A1A]"}`}>
                      {c.type === "percent" ? `-${c.value}%` : `-${formatPrice(c.value)}`}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-[#9B7A92] text-sm">{formatPrice(c.minOrder)}</td>
                  <td className="px-5 py-4">
                    <div className="text-sm text-[#1A1A1A] font-medium">{c.usageCount}/{c.maxUsage}</div>
                    <div className="mt-1 h-1 w-20 bg-[#FCE8F4] rounded-full overflow-hidden">
                      <div className="h-full bg-[#E91E8C] rounded-full" style={{ width: `${Math.min(100, (c.usageCount / c.maxUsage) * 100)}%` }} />
                    </div>
                  </td>
                  <td className="px-5 py-4 text-[#9B7A92] text-sm">{c.expiresAt}</td>
                  <td className="px-5 py-4">
                    <button onClick={() => setCoupons((prev) => prev.map((p) => p.id === c.id ? { ...p, active: !p.active } : p))}>
                      {c.active ? <ToggleRight size={24} className="text-[#1A1A1A]" /> : <ToggleLeft size={24} className="text-[#9B7A92]" />}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button className="text-[#9B7A92] hover:text-[#1A1A1A]"><Edit size={15} /></button>
                      <button onClick={() => setCoupons((prev) => prev.filter((p) => p.id !== c.id))} className="text-[#9B7A92] hover:text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
