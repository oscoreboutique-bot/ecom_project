import { useState } from "react";
import { ChevronDown, Search, MessageCircle, Phone, Mail, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type FAQPageProps = {
  onNavigate: (page: string) => void;
};

const categories = ["Toutes", "Commandes", "Livraison", "Paiement", "Retours", "Produits", "Compte"];

const faqs = [
  {
    category: "Commandes",
    q: "Comment passer une commande sur La Bootik ?",
    a: "C'est super simple ! Parcours le catalogue, choisis ta taille et ta couleur, puis clique sur 'Ajouter au panier'. Une fois ton panier prêt, clique sur 'Commander maintenant' et suis les étapes. Tu recevras une confirmation par SMS et WhatsApp dans les minutes qui suivent.",
  },
  {
    category: "Commandes",
    q: "Puis-je modifier ou annuler ma commande ?",
    a: "Tu peux modifier ou annuler ta commande dans les 2 heures qui suivent sa validation, avant qu'elle ne parte en préparation. Contacte-nous rapidement sur WhatsApp au +225 07 07 00 00 00. Après ce délai, la commande est en cours de préparation et ne peut plus être annulée.",
  },
  {
    category: "Commandes",
    q: "Comment suivre ma commande en temps réel ?",
    a: "Dès l'expédition de ta commande, tu reçois un SMS avec un lien de suivi. Tu peux aussi te connecter à ton espace client et accéder à la page 'Suivi de commande' pour voir l'état en temps réel avec notre carte de livraison interactive.",
  },
  {
    category: "Livraison",
    q: "Quels sont les délais et tarifs de livraison ?",
    a: "Pour Abidjan : livraison en 24 à 48h ouvrables pour 1 500 FCFA. Pour l'intérieur de la Côte d'Ivoire : 3 à 5 jours ouvrables pour 3 500 FCFA. La livraison est GRATUITE pour toute commande supérieure à 50 000 FCFA. Nous livrons dans toutes les communes d'Abidjan et dans les principales villes de CI.",
  },
  {
    category: "Livraison",
    q: "Livrez-vous en dehors de la Côte d'Ivoire ?",
    a: "Pour l'instant, nous livrons uniquement en Côte d'Ivoire. Nous travaillons à l'extension vers d'autres pays d'Afrique de l'Ouest — tu seras informé par newsletter dès l'ouverture vers ton pays. Reste connecté !",
  },
  {
    category: "Livraison",
    q: "Que faire si je ne suis pas disponible à la livraison ?",
    a: "Notre livreur te contacte avant de passer. Si tu n'es pas disponible, une 2ème tentative est faite le lendemain. Tu peux aussi nous indiquer une personne de confiance qui peut réceptionner le colis à ta place — précise-le dans les instructions de livraison lors de ta commande.",
  },
  {
    category: "Paiement",
    q: "Quels modes de paiement acceptez-vous ?",
    a: "Nous acceptons : Orange Money, MTN MoMo, Wave, Moov Money, cartes Visa/Mastercard, et le paiement à la livraison (espèces). Tous les paiements digitaux sont sécurisés via CinetPay. Pour le paiement à la livraison, prépare l'exact en liquide.",
  },
  {
    category: "Paiement",
    q: "Mon paiement Mobile Money a échoué, que faire ?",
    a: "Vérifie d'abord que tu as suffisamment de crédit sur ton compte Mobile Money et que tu as bien confirmé la demande de paiement. Si le problème persiste, contacte-nous sur WhatsApp avec ton numéro de commande — on résoudra ça ensemble dans les plus brefs délais.",
  },
  {
    category: "Paiement",
    q: "Les paiements sont-ils sécurisés ?",
    a: "Absolument ! Tous nos paiements sont traités par CinetPay, certifié PCI DSS. Tes données bancaires ne sont jamais stockées sur nos serveurs. La connexion est chiffrée SSL 256-bit. Tu peux commander en toute confiance.",
  },
  {
    category: "Retours",
    q: "Quelle est votre politique de retour ?",
    a: "Tu as 14 jours calendaires à compter de la réception pour retourner un article. L'article doit être non porté, non lavé, avec ses étiquettes intactes et dans son emballage d'origine. Les articles en promotion sont échangeables mais non remboursables.",
  },
  {
    category: "Retours",
    q: "Comment initier un retour ?",
    a: "Contacte notre service client sur WhatsApp (+225 07 07 00 00 00) avec ton numéro de commande et la raison du retour. On t'enverra les instructions détaillées et l'adresse de retour. Le remboursement est effectué sous 3 à 5 jours ouvrables après réception du colis.",
  },
  {
    category: "Produits",
    q: "Les photos sont-elles fidèles aux produits réels ?",
    a: "Nous faisons tout pour que les photos représentent fidèlement les produits. Les couleurs peuvent légèrement varier selon la luminosité de ton écran. Si tu as un doute sur une couleur ou une texture, n'hésite pas à nous demander des photos supplémentaires sur WhatsApp avant de commander.",
  },
  {
    category: "Produits",
    q: "Comment choisir la bonne taille ?",
    a: "Chaque fiche produit dispose d'un guide des tailles. En règle générale : XS (80-84cm), S (84-88cm), M (88-92cm), L (92-96cm), XL (96-100cm), XXL (100-104cm). En cas de doute, prends toujours la taille au-dessus. Tu peux aussi nous envoyer tes mesures et on te conseille directement.",
  },
  {
    category: "Produits",
    q: "Les articles sont-ils authentiques et de qualité ?",
    a: "Oui, à 100% ! Nous travaillons directement avec des artisans locaux certifiés et des marques reconnues comme Vlisco pour le wax hollandais. Chaque article est inspecté avant expédition. Nous proposons également une garantie satisfaction — si tu n'es pas satisfait, on trouve une solution.",
  },
  {
    category: "Compte",
    q: "Comment créer un compte client ?",
    a: "Tu peux commander sans compte, mais créer un compte te permet de suivre tes commandes, accumuler des points fidélité et gérer tes adresses. Clique sur 'Mon compte' dans le menu, puis 'Créer un compte'. L'inscription prend moins de 2 minutes avec ton email ou numéro de téléphone.",
  },
  {
    category: "Compte",
    q: "Comment fonctionne le programme de fidélité ?",
    a: "Pour chaque commande, tu gagnes 1 point pour 100 FCFA dépensés. Les points s'accumulent et te donnent accès à des statuts : Silver (500 pts), Gold (1 000 pts), Platinum (2 000 pts). Chaque statut offre des avantages exclusifs : réductions, accès en avant-première aux nouvelles collections, livraison prioritaire.",
  },
];

export function FAQPage({ onNavigate }: FAQPageProps) {
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = faqs.filter((f) => {
    const matchCat = activeCategory === "Toutes" || f.category === activeCategory;
    const matchSearch =
      !search ||
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#FFF5FB]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1A1A1A] to-[#1A1A1A] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-[#E91E8C]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HelpCircle size={30} className="text-[#E91E8C]" />
          </div>
          <h1
            className="text-white mb-3"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700 }}
          >
            Comment on peut t'aider ?
          </h1>
          <p className="text-white/70 mb-8">
            Toutes les réponses à tes questions sur La Bootik — commandes, livraison, paiement et plus.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9B7A92]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cherche ta question..."
              className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-white text-[#1A1A1A] placeholder:text-[#9B7A92] focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40"
            />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Categories */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-[#E91E8C] text-white shadow-md"
                  : "bg-white text-[#9B7A92] border border-[rgba(26,15,0,0.1)] hover:border-[#E91E8C]/40 hover:text-[#E91E8C]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-3xl mb-3">🤔</p>
            <p className="text-[#1A1A1A] font-semibold text-lg">Aucune question trouvée</p>
            <p className="text-[#9B7A92] text-sm mt-1 mb-6">Essaie d'autres mots-clés ou contacte-nous directement</p>
          </div>
        ) : (
          <div className="space-y-3 mb-12">
            {filtered.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <motion.div
                  key={i}
                  layout
                  className="bg-white rounded-2xl border border-[rgba(26,15,0,0.06)] overflow-hidden hover:border-[rgba(232,96,10,0.2)] transition-colors"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-start gap-4 p-5 text-left"
                  >
                    <div className="w-7 h-7 bg-[#E91E8C]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#E91E8C] font-bold text-xs">Q</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[#1A1A1A] font-semibold text-sm leading-snug">{faq.q}</p>
                      <span className="text-[#9B7A92] text-xs mt-1 inline-block">{faq.category}</span>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 mt-0.5"
                    >
                      <ChevronDown size={18} className="text-[#9B7A92]" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 flex gap-4">
                          <div className="w-7 h-7 bg-[#1A1A1A]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <span className="text-[#1A1A1A] font-bold text-xs">R</span>
                          </div>
                          <p className="text-[#9B7A92] text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Contact CTA */}
        <div className="bg-[#1A1A1A] rounded-3xl p-8 text-white text-center">
          <p
            className="text-white mb-2"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700 }}
          >
            Tu n'as pas trouvé ta réponse ?
          </p>
          <p className="text-white/70 text-sm mb-6">
            Notre équipe est disponible 7j/7 pour t'aider. Choisis le canal qui te convient le mieux.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: MessageCircle, label: "WhatsApp", sub: "+225 07 07 00 00 00", color: "#25D366" },
              { icon: Phone, label: "Téléphone", sub: "Lun–Sam 8h–19h", color: "#E91E8C" },
              { icon: Mail, label: "Email", sub: "contact@labootik.ci", color: "#1A7BDB" },
            ].map(({ icon: Icon, label, sub, color }) => (
              <button
                key={label}
                className="flex flex-col items-center gap-2 p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: color + "30" }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <p className="text-white font-semibold text-sm">{label}</p>
                <p className="text-white/50 text-xs">{sub}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
