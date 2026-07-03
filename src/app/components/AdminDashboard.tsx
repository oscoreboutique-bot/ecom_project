import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Tag, BarChart2,
  TrendingUp, TrendingDown, ChevronLeft, Eye, Edit, Plus, AlertCircle, Bell, Megaphone
} from "lucide-react";
import { motion } from "motion/react";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductsContext";
import { AdminCoupons } from "./AdminCoupons";
import { AdminMarketing } from "./AdminMarketing";
import { AdminAnalytics } from "./AdminAnalytics";
import { AdminProducts } from "./AdminProducts";
import { AdminOrders } from "./AdminOrders";

type AdminDashboardProps = {
  onBack: () => void;
  onLogout: () => void;
};

const salesData = [
  { month: "Jan", ventes: 850000, commandes: 34 },
  { month: "Fév", ventes: 1200000, commandes: 48 },
  { month: "Mar", ventes: 980000, commandes: 39 },
  { month: "Avr", ventes: 1450000, commandes: 58 },
  { month: "Mai", ventes: 1680000, commandes: 67 },
  { month: "Jun", ventes: 2100000, commandes: 84 },
];

const categoryData = [
  { name: "Robes", value: 35, color: "#E91E8C" },
  { name: "Bijoux", value: 22, color: "#D4A017" },
  { name: "Sacs", value: 18, color: "#1A1A1A" },
  { name: "Chaussures", value: 15, color: "#8B2FC9" },
  { name: "Pagnes", value: 10, color: "#1A7BDB" },
];

const recentOrders = [
  { id: "LB-00847291", client: "Aminata Koné", date: "Aujourd'hui 14:32", total: 28500, status: "Livré", items: 1 },
  { id: "LB-00847290", client: "Kofi Asante", date: "Aujourd'hui 11:15", total: 52000, status: "En cours", items: 2 },
  { id: "LB-00847289", client: "Fatou Diallo", date: "Hier 18:44", total: 18900, status: "Livré", items: 1 },
  { id: "LB-00847288", client: "Mariam Coulibaly", date: "Hier 09:12", total: 45000, status: "Expédié", items: 3 },
  { id: "LB-00847287", client: "Awa Traoré", date: "17 Jun", total: 22000, status: "Annulé", items: 1 },
];

const statusColors: Record<string, string> = {
  Livré: "bg-emerald-50 text-emerald-600",
  "En cours": "bg-[#E91E8C]/15 text-[#E91E8C]",
  Expédié: "bg-[#1A7BDB]/15 text-[#1A7BDB]",
  Annulé: "bg-red-100 text-red-700",
};

type NavItem = "dashboard" | "products" | "orders" | "clients" | "promos" | "analytics" | "marketing";

export function AdminDashboard({ onBack, onLogout }: AdminDashboardProps) {
  const [activeNav, setActiveNav] = useState<NavItem>("dashboard");
  const { products } = useProducts();

  const navItems: { id: NavItem; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    { id: "products", label: "Produits", icon: Package },
    { id: "orders", label: "Commandes", icon: ShoppingCart },
    { id: "clients", label: "Clients", icon: Users },
    { id: "promos", label: "Coupons", icon: Tag },
    { id: "marketing", label: "Marketing", icon: Megaphone },
    { id: "analytics", label: "Analytiques", icon: BarChart2 },
  ];

  const stats = [
    { label: "Revenus (juin)", value: "2 100 000 FCFA", change: +25, icon: TrendingUp, color: "#E91E8C" },
    { label: "Commandes", value: "84", change: +18, icon: ShoppingCart, color: "#1A1A1A" },
    { label: "Clients actifs", value: "1 247", change: +12, icon: Users, color: "#D4A017" },
    { label: "Taux conversion", value: "3.4%", change: -2, icon: BarChart2, color: "#8B2FC9" },
  ];

  return (
    <div className="min-h-screen bg-[#FCE8F4] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1A1A1A] flex-col hidden lg:flex">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#E91E8C] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold" style={{ fontFamily: "var(--font-display)" }}>LB</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Labootik</p>
              <p className="text-white/40 text-xs">Administration</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${
                activeNav === id
                  ? "bg-[#E91E8C] text-white"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors"
          >
            <ChevronLeft size={16} />
            Retour à la boutique
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-[rgba(26,15,0,0.08)] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="lg:hidden text-[#9B7A92] hover:text-[#E91E8C]">
              <ChevronLeft size={20} />
            </button>
            <div>
              <h1 className="text-[#1A1A1A] font-bold text-lg">
                {navItems.find((n) => n.id === activeNav)?.label}
              </h1>
              <p className="text-[#9B7A92] text-xs">Mercredi 17 juin 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#FCE8F4] text-[#9B7A92] transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E91E8C] rounded-full" />
            </button>
            <button
              onClick={onLogout}
              className="rounded-2xl border border-[#E91E8C]/20 bg-[#FFF5FB] px-4 py-2 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#FCE8F4]"
            >
              Déconnexion
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#E91E8C] rounded-full flex items-center justify-center text-white text-sm font-bold">A</div>
              <span className="text-[#1A1A1A] text-sm font-medium hidden sm:block">Admin</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats — dashboard overview only */}
          {activeNav === "dashboard" && <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              const isPositive = stat.change > 0;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-5 border border-[rgba(26,15,0,0.06)]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: stat.color + "20" }}>
                      <Icon size={20} style={{ color: stat.color }} />
                    </div>
                    <span className={`flex items-center gap-1 text-xs font-semibold ${isPositive ? "text-emerald-600" : "text-red-500"}`}>
                      {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {Math.abs(stat.change)}%
                    </span>
                  </div>
                  <p className="text-[#9B7A92] text-xs mb-1">{stat.label}</p>
                  <p className="text-[#1A1A1A] font-bold text-lg leading-tight">{stat.value}</p>
                </motion.div>
              );
            })}
          </div>}

          {/* Charts + recent orders — dashboard only */}
          {activeNav === "dashboard" && <>
          {/* Charts */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)]">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[#1A1A1A] font-bold">Ventes 2026</h3>
                <select className="text-xs bg-[#FCE8F4] rounded-lg px-3 py-1.5 text-[#9B7A92] focus:outline-none">
                  <option>6 derniers mois</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={salesData} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,15,0,0.06)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9B7A92" }} axisLine={false} tickLine={false} tickFormatter={(v) => (v / 1000) + "k"} />
                  <Tooltip
                    formatter={(v: number) => [formatPrice(v), "Ventes"]}
                    contentStyle={{ background: "#1A1A1A", border: "none", borderRadius: "10px", color: "#fff", fontSize: 12 }}
                    labelStyle={{ color: "#D4A017" }}
                  />
                  <Bar dataKey="ventes" fill="#E91E8C" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[rgba(26,15,0,0.06)]">
              <h3 className="text-[#1A1A1A] font-bold mb-5">Ventes par catégorie</h3>
              <div className="flex justify-center mb-4">
                <PieChart width={160} height={160}>
                  <Pie data={categoryData} cx={80} cy={80} innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                    {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </div>
              <div className="space-y-2">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-[#1A1A1A]">{cat.name}</span>
                    </div>
                    <span className="text-[#9B7A92] font-medium">{cat.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)]">
            <div className="flex items-center justify-between p-6 border-b border-[rgba(26,15,0,0.06)]">
              <h3 className="text-[#1A1A1A] font-bold">Dernières commandes</h3>
              <button className="text-[#E91E8C] text-sm font-semibold hover:underline">Voir tout</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[rgba(26,15,0,0.06)]">
                    {["Référence", "Client", "Date", "Articles", "Total", "Statut", "Actions"].map((h) => (
                      <th key={h} className="text-left px-6 py-3 text-[#9B7A92] text-xs font-semibold uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-[rgba(26,15,0,0.04)] hover:bg-[#FFF5FB] transition-colors">
                      <td className="px-6 py-4 text-[#E91E8C] font-mono text-sm font-semibold">{order.id}</td>
                      <td className="px-6 py-4 text-[#1A1A1A] font-medium text-sm">{order.client}</td>
                      <td className="px-6 py-4 text-[#9B7A92] text-sm">{order.date}</td>
                      <td className="px-6 py-4 text-[#1A1A1A] text-sm">{order.items}</td>
                      <td className="px-6 py-4 text-[#1A1A1A] font-semibold text-sm">{formatPrice(order.total)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="text-[#9B7A92] hover:text-[#E91E8C] transition-colors"><Eye size={15} /></button>
                          <button className="text-[#9B7A92] hover:text-[#1A1A1A] transition-colors"><Edit size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          </>}

          {/* Sub-module routing */}
          {activeNav === "products" && <AdminProducts />}
          {activeNav === "orders" && <AdminOrders />}
          {activeNav === "promos" && <AdminCoupons />}
          {activeNav === "marketing" && <AdminMarketing />}
          {activeNav === "analytics" && <AdminAnalytics />}

          {/* Dashboard-only: low stock alert */}
          {activeNav === "dashboard" && (
            <div className="bg-[#E91E8C]/10 border border-[#E91E8C]/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} className="text-[#E91E8C]" />
                <h3 className="text-[#E91E8C] font-bold">Stock faible — action requise</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {products.filter((p) => p.stock_quantity <= 8).map((product) => (
                  <div key={product.id} className="flex items-center gap-3 bg-white rounded-xl p-3">
                    <img src={product.images[0]} alt={product.name} className="w-10 h-12 rounded-lg object-cover bg-[#FCE8F4]" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1A1A1A] font-medium text-xs line-clamp-1">{product.name}</p>
                      <p className={`text-xs font-bold ${product.stock <= 3 ? "text-red-500" : "text-[#E91E8C]"}`}>
                        {product.stock} en stock
                      </p>
                    </div>
                    <button className="text-[#1A1A1A]"><Plus size={16} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
