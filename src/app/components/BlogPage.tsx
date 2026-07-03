import { useState } from "react";
import { ArrowRight, Clock, Tag, Search, BookOpen } from "lucide-react";
import { motion } from "motion/react";

type BlogPageProps = { onNavigate: (page: string) => void };

const articles = [
  {
    id: "1", title: "Comment porter le wax en 2026 : 7 looks tendance", excerpt: "Le tissu wax s'invite dans tous les styles — du casual chic au grand cérémoniel.",
    image: "https://images.unsplash.com/photo-1781274054609-65996b16c891?w=800&h=500&fit=crop&auto=format",
    category: "Tendances", author: "Aïssatou Diallo", date: "12 juin 2026", readTime: "5 min", featured: true, tags: ["wax", "tendances"],
  },
  {
    id: "2", title: "Guide des tailles : Commander sans essayer", excerpt: "Fini les mauvaises surprises ! Notre guide pour choisir la bonne taille.",
    image: "https://images.unsplash.com/photo-1552710307-537199cd41c0?w=800&h=500&fit=crop&auto=format",
    category: "Conseils", author: "Marie-Claire Kouassi", date: "8 juin 2026", readTime: "4 min", featured: false, tags: ["guide", "tailles"],
  },
  {
    id: "3", title: "5 artisans ivoiriens à suivre en 2026", excerpt: "Ces talents locaux façonnent l'artisanat ivoirien contemporain.",
    image: "https://images.unsplash.com/photo-1625646741211-711bdd65c570?w=800&h=500&fit=crop&auto=format",
    category: "Artisans", author: "Konan Brou", date: "3 juin 2026", readTime: "7 min", featured: false, tags: ["artisans", "made-in-CI"],
  },
  {
    id: "4", title: "Le grand boubou : histoire et symbolique", excerpt: "Vêtement de prestige et de cérémonie, le boubou traverse les siècles.",
    image: "https://images.unsplash.com/photo-1776880470432-141435e80e0b?w=800&h=500&fit=crop&auto=format",
    category: "Culture", author: "Fatou Sow", date: "28 mai 2026", readTime: "8 min", featured: false, tags: ["boubou", "culture"],
  },
  {
    id: "5", title: "Bijoux Krobo : l'or du Ghana dans ta garde-robe", excerpt: "Les perles Krobo, symbole de beauté au Ghana, sont sur La Bootik.",
    image: "https://images.unsplash.com/photo-1601387603639-387c75bdcb0d?w=800&h=500&fit=crop&auto=format",
    category: "Artisans", author: "Ama Asante", date: "22 mai 2026", readTime: "6 min", featured: false, tags: ["krobo", "bijoux"],
  },
  {
    id: "6", title: "Entretenir ton wax pour qu'il dure des années", excerpt: "Nos conseils lavage, séchage, repassage pour garder tes couleurs vives.",
    image: "https://images.unsplash.com/photo-1578509566163-068acd11b8e7?w=800&h=500&fit=crop&auto=format",
    category: "Conseils", author: "Aminata Koné", date: "15 mai 2026", readTime: "3 min", featured: false, tags: ["entretien", "wax"],
  },
];

const catColors: Record<string, string> = {
  Tendances: "bg-[#E91E8C]/15 text-[#E91E8C]",
  Conseils: "bg-[#1A1A1A]/15 text-[#1A1A1A]",
  Artisans: "bg-[#D4A017]/20 text-[#8A5900]",
  Culture: "bg-purple-100 text-purple-700",
};

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [search, setSearch] = useState("");
  const categories = ["Tous", "Tendances", "Conseils", "Artisans", "Culture"];
  const featured = articles.find((a) => a.featured);
  const filtered = articles.filter((a) => {
    const matchCat = activeCategory === "Tous" || a.category === activeCategory;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });
  const grid = filtered.filter((a) => !a.featured || activeCategory !== "Tous" || !!search);

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      <div className="bg-[#1A1A1A] text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen size={20} className="text-[#D4A017]" />
            <span className="text-[#D4A017] font-semibold text-sm uppercase tracking-widest">Le Magazine</span>
          </div>
          <h1 className="text-white mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 700 }}>
            Mode, Artisanat & Culture
          </h1>
          <p className="text-white/70 mb-8">Conseils, tendances, portraits d'artisans ivoiriens.</p>
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Chercher un article..."
              className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none" />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat ? "bg-[#E91E8C] text-white shadow-md" : "bg-white text-[#9B7A92] border border-[rgba(26,15,0,0.1)] hover:border-[#E91E8C]/40"}`}>
              {cat}
            </button>
          ))}
        </div>

        {featured && activeCategory === "Tous" && !search && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl overflow-hidden border border-[rgba(26,15,0,0.06)] shadow-sm mb-10 hover:shadow-lg transition-shadow">
            <div className="relative overflow-hidden">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover min-h-64" />
              <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${catColors[featured.category]}`}>{featured.category}</span>
              <span className="absolute top-4 left-28 bg-[#D4A017] text-[#1A1A1A] text-xs font-bold px-3 py-1.5 rounded-full">★ À la une</span>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <h2 className="text-[#1A1A1A] mb-4 hover:text-[#E91E8C] transition-colors cursor-pointer" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.3rem,2.5vw,1.6rem)", fontWeight: 700, lineHeight: 1.25 }}>
                {featured.title}
              </h2>
              <p className="text-[#9B7A92] leading-relaxed mb-6 text-sm">{featured.excerpt}</p>
              <div className="flex items-center gap-4 mb-6 text-xs text-[#9B7A92]">
                <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime}</span>
                <span>{featured.date}</span>
              </div>
              <button className="self-start flex items-center gap-2 bg-[#E91E8C] text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-[#C4186F] transition-colors">
                Lire l'article <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {grid.map((article, i) => (
            <motion.article key={article.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl overflow-hidden border border-[rgba(26,15,0,0.06)] hover:shadow-lg hover:border-[rgba(232,96,10,0.2)] transition-all group cursor-pointer">
              <div className="relative overflow-hidden aspect-video">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${catColors[article.category] ?? "bg-gray-100 text-gray-700"}`}>{article.category}</span>
              </div>
              <div className="p-5">
                <h3 className="text-[#1A1A1A] hover:text-[#E91E8C] transition-colors leading-snug" style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700 }}>
                  {article.title}
                </h3>
                <p className="text-[#9B7A92] text-sm mt-2 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[rgba(26,15,0,0.06)]">
                  <span className="text-[#9B7A92] text-xs flex items-center gap-1"><Clock size={11} /> {article.readTime} · {article.date}</span>
                  <div className="flex gap-1">
                    {article.tags.slice(0, 1).map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-[10px] text-[#9B7A92] bg-[#FCE8F4] px-2 py-0.5 rounded-full">
                        <Tag size={9} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-[#E91E8C] to-[#C4186F] rounded-3xl p-10 text-white text-center">
          <h2 className="text-white mb-3" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}>
            Ne rate aucun article
          </h2>
          <p className="text-white/80 mb-6 text-sm">Reçois nos meilleurs articles mode + les promos exclusives La Bootik</p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input type="email" placeholder="Ton email..." className="flex-1 px-4 py-3 rounded-xl bg-white/15 text-white placeholder:text-white/50 focus:outline-none border border-white/20 text-sm" />
            <button className="px-5 py-3 bg-white text-[#E91E8C] rounded-xl font-bold text-sm hover:bg-[#FFF5FB] transition-colors">S'inscrire</button>
          </div>
        </div>
      </div>
    </div>
  );
}
