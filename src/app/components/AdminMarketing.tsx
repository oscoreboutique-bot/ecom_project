import { Users, Send, Target, TrendingUp, Mail, MessageCircle, Zap, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatPrice } from "../data/products";

const segments = [
  { id: "vip", name: "Clients VIP", color: "#D4A017", count: 89, description: "> 5 commandes ou > 150 000 FCFA", avgOrderValue: 52000, icon: "👑" },
  { id: "regular", name: "Clients fidèles", color: "#1A1A1A", count: 342, description: "2-4 commandes actifs 60j", avgOrderValue: 28500, icon: "💚" },
  { id: "new", name: "Nouveaux clients", color: "#1A7BDB", count: 478, description: "1ère commande dans les 30j", avgOrderValue: 18900, icon: "🌟" },
  { id: "inactive", name: "Clients inactifs", color: "#9B7A92", count: 215, description: "Dernière commande > 90j", avgOrderValue: 22000, icon: "😴" },
  { id: "cart", name: "Paniers abandonnés", color: "#E91E8C", count: 156, description: "Panier sans achat finalisé", avgOrderValue: 31000, icon: "🛒" },
];

const campaigns = [
  { id: "1", name: "Soldes d'été — VIP en avant-première", segment: "Clients VIP", channel: "WhatsApp", sent: 89, opened: 78, converted: 22, revenue: 1144000, status: "Terminée", date: "10 juin" },
  { id: "2", name: "Réactivation clients dormants", segment: "Clients inactifs", channel: "Email + WhatsApp", sent: 215, opened: 134, converted: 18, revenue: 396000, status: "Terminée", date: "1 juin" },
  { id: "3", name: "Bienvenue nouveaux inscrits — -10%", segment: "Nouveaux clients", channel: "Email", sent: 478, opened: 312, converted: 87, revenue: 1642000, status: "Active", date: "En cours" },
];

const engagementData = [
  { day: "Lun", opens: 45, clicks: 22, conversions: 8 },
  { day: "Mar", opens: 62, clicks: 34, conversions: 12 },
  { day: "Mer", opens: 38, clicks: 18, conversions: 5 },
  { day: "Jeu", opens: 78, clicks: 45, conversions: 19 },
  { day: "Ven", opens: 91, clicks: 56, conversions: 24 },
  { day: "Sam", opens: 105, clicks: 68, conversions: 31 },
  { day: "Dim", opens: 72, clicks: 41, conversions: 16 },
];

const channelColors: Record<string, string> = {
  WhatsApp: "bg-green-100 text-green-700",
  Email: "bg-blue-100 text-blue-700",
  "Email + WhatsApp": "bg-purple-100 text-purple-700",
};

const statusColors: Record<string, string> = {
  Active: "bg-[#1A1A1A]/15 text-[#1A1A1A]",
  Terminée: "bg-[#FCE8F4] text-[#9B7A92]",
};

const totalClients = segments.reduce((s, seg) => s + seg.count, 0);

export function AdminMarketing() {
  return (
    <div className="space-y-6">
      {/* Segments */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-[#1A1A1A] font-bold flex items-center gap-2">
            <Target size={18} className="text-[#E91E8C]" /> Segmentation — {totalClients} clients
          </h3>
          <span className="text-[#9B7A92] text-xs">IA · K-means clustering</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {segments.map((seg) => (
            <motion.div key={seg.id} whileHover={{ scale: 1.02 }}
              className="p-4 rounded-2xl border border-[rgba(26,15,0,0.06)] hover:border-[rgba(26,15,0,0.15)] transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{seg.icon}</span>
                  <span className="font-bold text-[#1A1A1A] text-sm">{seg.name}</span>
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: "var(--font-display)", color: seg.color }}>{seg.count}</span>
              </div>
              <p className="text-[#9B7A92] text-xs mb-2">{seg.description}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9B7A92]">Panier moy.</span>
                <span className="font-semibold" style={{ color: seg.color }}>{formatPrice(seg.avgOrderValue)}</span>
              </div>
              <div className="mt-2 h-1.5 bg-[#FCE8F4] rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(seg.count / totalClients) * 100}%`, backgroundColor: seg.color }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Engagement chart */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
        <h3 className="text-[#1A1A1A] font-bold mb-5 flex items-center gap-2">
          <BarChart3 size={18} className="text-[#E91E8C]" /> Engagement 7 derniers jours
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={engagementData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,15,0,0.06)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9B7A92" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#1A1A1A", border: "none", borderRadius: "10px", color: "#fff", fontSize: 12 }} />
            <Line dataKey="opens" stroke="#E91E8C" strokeWidth={2} dot={false} name="Ouvertures" />
            <Line dataKey="clicks" stroke="#1A1A1A" strokeWidth={2} dot={false} name="Clics" />
            <Line dataKey="conversions" stroke="#D4A017" strokeWidth={2} dot={false} name="Conversions" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Campaigns */}
      <div className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)]">
        <div className="flex items-center justify-between p-6 border-b border-[rgba(26,15,0,0.06)]">
          <h3 className="text-[#1A1A1A] font-bold flex items-center gap-2"><Send size={18} className="text-[#E91E8C]" /> Campagnes</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#E91E8C] text-white rounded-xl text-sm font-semibold hover:bg-[#C4186F] transition-colors">
            <Zap size={14} /> Nouvelle campagne
          </button>
        </div>
        <div className="divide-y divide-[rgba(26,15,0,0.04)]">
          {campaigns.map((campaign) => {
            const openRate = Math.round((campaign.opened / campaign.sent) * 100);
            const convRate = Math.round((campaign.converted / campaign.sent) * 100);
            return (
              <div key={campaign.id} className="p-6 hover:bg-[#FFF5FB] transition-colors">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-[#1A1A1A] font-semibold text-sm">{campaign.name}</p>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[campaign.status] ?? "bg-gray-100 text-gray-600"}`}>{campaign.status}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#9B7A92]">
                      <Users size={11} /> {campaign.segment} ·
                      <span className={`px-2 py-0.5 rounded-full font-medium ${channelColors[campaign.channel] ?? "bg-gray-100 text-gray-600"}`}>{campaign.channel}</span> ·
                      {campaign.date}
                    </div>
                  </div>
                  <p className="text-[#1A1A1A] font-bold text-sm whitespace-nowrap">{formatPrice(campaign.revenue)}</p>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Envoyés", value: campaign.sent, color: "#9B7A92" },
                    { label: "Ouvertures", value: `${openRate}%`, color: "#1A7BDB" },
                    { label: "Clics", value: campaign.opened, color: "#E91E8C" },
                    { label: "Conversions", value: `${convRate}%`, color: "#1A1A1A" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="bg-[#FCE8F4] rounded-xl p-3 text-center">
                      <p className="font-bold" style={{ color }}>{value}</p>
                      <p className="text-[#9B7A92] text-xs mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick send */}
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { icon: MessageCircle, title: "Campagne WhatsApp", desc: "Message groupé via WhatsApp Business API", color: "#1A1A1A", label: "Envoyer WhatsApp" },
          { icon: Mail, title: "Campagne Email", desc: "Email HTML responsive avec suivi ouvertures", color: "#E91E8C", label: "Envoyer Email" },
        ].map(({ icon: Icon, title, desc, color, label }) => (
          <div key={title} className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: color + "20" }}>
                <Icon size={20} style={{ color }} />
              </div>
              <h4 className="text-[#1A1A1A] font-bold text-sm">{title}</h4>
            </div>
            <p className="text-[#9B7A92] text-xs leading-relaxed mb-4">{desc}</p>
            <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={{ backgroundColor: color }}>
              <Send size={14} /> {label}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
