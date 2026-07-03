import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, FunnelChart, Funnel, LabelList,
} from "recharts";
import { TrendingUp, TrendingDown, Activity, Target, Zap, Brain } from "lucide-react";
import { motion } from "motion/react";
import { formatPrice } from "../data/products";

// Revenue trend
const revenueTrend = [
  { month: "Jan", revenus: 850000, objectif: 900000 },
  { month: "Fév", revenus: 1200000, objectif: 1100000 },
  { month: "Mar", revenus: 980000, objectif: 1000000 },
  { month: "Avr", revenus: 1450000, objectif: 1300000 },
  { month: "Mai", revenus: 1680000, objectif: 1500000 },
  { month: "Jun", revenus: 2100000, objectif: 1700000 },
];

// Conversion funnel
const funnelData = [
  { name: "Visiteurs", value: 12480, fill: "#E91E8C" },
  { name: "Pages produit", value: 8734, fill: "#C4186F" },
  { name: "Ajout panier", value: 3241, fill: "#A03A06" },
  { name: "Checkout démarré", value: 1845, fill: "#7C2C04" },
  { name: "Commandes finalisées", value: 1124, fill: "#1A1A1A" },
];

// Hourly traffic
const hourlyTraffic = [
  { h: "0h", visitors: 45 },
  { h: "2h", visitors: 12 },
  { h: "4h", visitors: 8 },
  { h: "6h", visitors: 35 },
  { h: "8h", visitors: 180 },
  { h: "10h", visitors: 420 },
  { h: "12h", visitors: 560 },
  { h: "14h", visitors: 490 },
  { h: "16h", visitors: 620 },
  { h: "18h", visitors: 780 },
  { h: "20h", visitors: 650 },
  { h: "22h", visitors: 340 },
];

// Sales forecast (Prophet-style)
const forecastData = [
  { period: "Jun (actuel)", actual: 2100000, forecast: 2080000, lower: 1900000, upper: 2250000 },
  { period: "Jul (J+30)", actual: null, forecast: 2380000, lower: 2100000, upper: 2650000 },
  { period: "Aoû (J+60)", actual: null, forecast: 2750000, lower: 2400000, upper: 3100000 },
  { period: "Sep (J+90)", actual: null, forecast: 3100000, lower: 2700000, upper: 3500000 },
];

// Top products performance
const topProducts = [
  { name: "Robe Wax Kente", revenue: 456000, units: 16, growth: 23 },
  { name: "Grand Boubou Brodé", revenue: 364000, units: 7, growth: 15 },
  { name: "Tissu Vlisco 6y", revenue: 315000, units: 9, growth: 8 },
  { name: "Sac Raphia Dorée", revenue: 284100, units: 15, growth: -3 },
  { name: "Ensemble Bogolan", revenue: 270000, units: 6, growth: 31 },
];

// Traffic sources
const trafficSources = [
  { name: "Facebook / Instagram", pct: 42, color: "#1A7BDB" },
  { name: "WhatsApp (partages)", pct: 28, color: "#25D366" },
  { name: "Recherche Google", pct: 18, color: "#E91E8C" },
  { name: "Accès direct", pct: 8, color: "#D4A017" },
  { name: "Autres", pct: 4, color: "#9B7A92" },
];

export function AdminAnalytics() {
  const conversionRate = ((funnelData[4]!.value / funnelData[0]!.value) * 100).toFixed(1);
  const cartAbandonRate = (
    ((funnelData[2]!.value - funnelData[4]!.value) / funnelData[2]!.value) * 100
  ).toFixed(1);

  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Taux de conversion", value: `${conversionRate}%`, sub: "Visiteurs → Acheteurs", icon: Target, change: +0.4, color: "#E91E8C" },
          { label: "Panier abandonné", value: `${cartAbandonRate}%`, sub: "Après ajout panier", icon: Activity, change: -2.1, color: "#1A1A1A" },
          { label: "Panier moyen", value: "28 500 FCFA", sub: "par commande", icon: Zap, change: +8, color: "#D4A017" },
          { label: "LTV client", value: "94 000 FCFA", sub: "valeur vie sur 12 mois", icon: Brain, change: +12, color: "#8B2FC9" },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          const isPositive = kpi.change > 0;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 border border-[rgba(26,15,0,0.06)]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: kpi.color + "20" }}>
                  <Icon size={18} style={{ color: kpi.color }} />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${isPositive ? "text-[#1A1A1A]" : "text-red-500"}`}>
                  {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {Math.abs(kpi.change)}%
                </span>
              </div>
              <p className="text-[#9B7A92] text-xs mb-1">{kpi.label}</p>
              <p className="text-[#1A1A1A] font-bold text-lg leading-tight">{kpi.value}</p>
              <p className="text-[#9B7A92] text-xs mt-0.5">{kpi.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Revenue vs Objectif */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-[#1A1A1A] font-bold">Revenus vs Objectifs 2026</h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-xs text-[#9B7A92]">
              <div className="w-3 h-0.5 bg-[#E91E8C] rounded" />
              Revenus réels
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#9B7A92]">
              <div className="w-3 h-0.5 bg-[rgba(26,15,0,0.2)] rounded border-dashed" />
              Objectif
            </div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={revenueTrend}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E91E8C" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#E91E8C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,15,0,0.06)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9B7A92" }} axisLine={false} tickLine={false} tickFormatter={(v) => (v / 1000000).toFixed(1) + "M"} />
            <Tooltip
              formatter={(v: number) => [formatPrice(v)]}
              contentStyle={{ background: "#1A1A1A", border: "none", borderRadius: "10px", color: "#fff", fontSize: 12 }}
            />
            <Area dataKey="revenus" stroke="#E91E8C" fill="url(#revenueGrad)" strokeWidth={2.5} name="Revenus" />
            <Line dataKey="objectif" stroke="rgba(26,15,0,0.3)" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Objectif" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Funnel + Hourly traffic */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Conversion funnel */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <h3 className="text-[#1A1A1A] font-bold mb-5">Entonnoir de conversion</h3>
          <div className="space-y-2">
            {funnelData.map((step, i) => {
              const prevVal = i === 0 ? step.value : funnelData[i - 1]!.value;
              const dropRate = i === 0 ? 100 : Math.round((step.value / prevVal) * 100);
              const pct = Math.round((step.value / funnelData[0]!.value) * 100);
              return (
                <div key={step.name}>
                  <div className="flex items-center justify-between mb-1 text-xs">
                    <span className="text-[#1A1A1A] font-medium">{step.name}</span>
                    <div className="flex items-center gap-2">
                      {i > 0 && (
                        <span className="text-red-400 text-[10px]">
                          ↓ {100 - dropRate}% perdus
                        </span>
                      )}
                      <span className="text-[#9B7A92]">{step.value.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-8 bg-[#FCE8F4] rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-lg flex items-center justify-end pr-3"
                      style={{ backgroundColor: step.fill }}
                    >
                      <span className="text-white text-xs font-bold">{pct}%</span>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="bg-[#E91E8C]/10 rounded-xl p-3 text-center">
              <p className="text-[#E91E8C] font-bold text-lg">{conversionRate}%</p>
              <p className="text-[#9B7A92] text-xs">Taux global</p>
            </div>
            <div className="bg-[#1A1A1A]/10 rounded-xl p-3 text-center">
              <p className="text-[#1A1A1A] font-bold text-lg">{funnelData[4]!.value.toLocaleString()}</p>
              <p className="text-[#9B7A92] text-xs">Commandes / mois</p>
            </div>
          </div>
        </div>

        {/* Hourly traffic */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <h3 className="text-[#1A1A1A] font-bold mb-1">Trafic par heure (aujourd'hui)</h3>
          <p className="text-[#9B7A92] text-xs mb-5">Pic d'activité : 18h–20h</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={hourlyTraffic} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,15,0,0.06)" vertical={false} />
              <XAxis dataKey="h" tick={{ fontSize: 10, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#1A1A1A", border: "none", borderRadius: "8px", color: "#fff", fontSize: 11 }}
                formatter={(v: number) => [`${v} visiteurs`]}
              />
              <Bar dataKey="visitors" fill="#E91E8C" radius={[4, 4, 0, 0]} name="Visiteurs" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Sales Forecast */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 bg-[#8B2FC9]/15 rounded-xl flex items-center justify-center">
            <Brain size={18} className="text-[#8B2FC9]" />
          </div>
          <div>
            <h3 className="text-[#1A1A1A] font-bold">Prévision des revenus — Modèle Prophet IA</h3>
            <p className="text-[#9B7A92] text-xs">Intervalle de confiance 80% · Actualisation hebdomadaire</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={forecastData}>
            <defs>
              <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B2FC9" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#8B2FC9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,15,0,0.06)" vertical={false} />
            <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: "#9B7A92" }} axisLine={false} tickLine={false} tickFormatter={(v) => (v / 1000000).toFixed(1) + "M"} />
            <Tooltip
              contentStyle={{ background: "#1A1A1A", border: "none", borderRadius: "10px", color: "#fff", fontSize: 12 }}
              formatter={(v: number | null) => v !== null ? [formatPrice(v)] : ["—"]}
            />
            <Area dataKey="upper" stroke="none" fill="url(#forecastGrad)" name="Borne sup." />
            <Area dataKey="lower" stroke="none" fill="#fff" name="Borne inf." />
            <Line dataKey="forecast" stroke="#8B2FC9" strokeWidth={2.5} strokeDasharray="6 3" dot={{ fill: "#8B2FC9", r: 4 }} name="Prévision" />
            <Line dataKey="actual" stroke="#E91E8C" strokeWidth={2.5} dot={{ fill: "#E91E8C", r: 4 }} name="Réel" connectNulls={false} />
          </AreaChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-3 gap-3 mt-4">
          {forecastData.slice(1).map((d) => (
            <div key={d.period} className="bg-[#8B2FC9]/10 rounded-xl p-3 text-center">
              <p className="text-[#8B2FC9] font-bold">{formatPrice(d.forecast)}</p>
              <p className="text-[#9B7A92] text-xs">{d.period}</p>
              <p className="text-[#9B7A92] text-[10px]">
                [{formatPrice(d.lower)} – {formatPrice(d.upper)}]
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Top products + Traffic sources */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top products */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <h3 className="text-[#1A1A1A] font-bold mb-5">Top produits du mois</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-4">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    backgroundColor: i === 0 ? "#D4A017" : i === 1 ? "#9B7A92" : i === 2 ? "#CD7F32" : "#FCE8F4",
                    color: i < 3 ? "#fff" : "#9B7A92",
                  }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[#1A1A1A] font-medium text-sm truncate">{p.name}</p>
                  <p className="text-[#9B7A92] text-xs">{p.units} vendus</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[#1A1A1A] font-bold text-sm">{formatPrice(p.revenue)}</p>
                  <span className={`text-xs font-semibold flex items-center justify-end gap-0.5 ${p.growth > 0 ? "text-[#1A1A1A]" : "text-red-500"}`}>
                    {p.growth > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {Math.abs(p.growth)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic sources */}
        <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
          <h3 className="text-[#1A1A1A] font-bold mb-5">Sources de trafic</h3>
          <div className="space-y-3">
            {trafficSources.map((src) => (
              <div key={src.name}>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: src.color }} />
                    <span className="text-[#1A1A1A] font-medium">{src.name}</span>
                  </div>
                  <span className="text-[#9B7A92] font-medium">{src.pct}%</span>
                </div>
                <div className="h-2 bg-[#FCE8F4] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${src.pct}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: src.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 bg-[#FCE8F4] rounded-xl p-4">
            <p className="text-[#9B7A92] text-xs font-semibold uppercase tracking-wide mb-1">💡 Insight IA</p>
            <p className="text-[#1A1A1A] text-xs leading-relaxed">
              Facebook/Instagram génère 42% du trafic mais 38% des ventes. WhatsApp a le meilleur taux de conversion (8.2%) — investis dans des campagnes de partage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
