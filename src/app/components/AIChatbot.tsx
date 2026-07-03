import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Sparkles, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductsContext";
import type { Product } from "../data/products";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  products?: Product[];
  timestamp: Date;
};

type AIChatbotProps = {
  onViewProduct: (product: Product) => void;
};

const SUGGESTIONS = [
  "Cherche une robe pour un mariage",
  "Quels sont vos bijoux ?",
  "Je veux du tissu wax Vlisco",
  "C'est quoi votre politique de retour ?",
];

function simulateResponse(msg: string, products: Product[]): { text: string; products?: Product[] } {
  const m = msg.toLowerCase();
  if (m.includes("mariage") || m.includes("cérémonie") || m.includes("ceremonie")) {
    const res = products.filter((p) => p.tags.some((t) => ["mariage", "ceremonie", "boubou", "wax"].includes(t)));
    return {
      text: "Pour un mariage, voici mes meilleures sélections ! 👗✨ La robe wax Kente Premium avec ses broderies dorées est un vrai coup de cœur. Le Grand Boubou convient aussi pour quelque chose de très élégant. Tu préfères quel style ?",
      products: res.slice(0, 3),
    };
  }
  if (m.includes("bijou") || m.includes("collier") || m.includes("bracelet") || m.includes("or")) {
    const res = products.filter((p) => p.category === "bijoux");
    return {
      text: "Nos bijoux africains sont vraiment magnifiques ! 💍 Le Collier Perles Krobo est fabriqué au Ghana avec des perles de verre recyclé — chaque pièce est unique. Tu as un budget en tête ?",
      products: res,
    };
  }
  if (m.includes("wax") || m.includes("vlisco") || m.includes("tissu") || m.includes("pagne")) {
    const res = products.filter((p) => p.category === "pagne" || p.tags.includes("wax"));
    return {
      text: "Le wax hollandais Vlisco, c'est la référence absolue en Côte d'Ivoire ! 🎨 6 yards d'un tissu de luxe aux couleurs intenses. Parfait pour te faire confectionner une tenue sur-mesure chez ta couturière.",
      products: res,
    };
  }
  if (m.includes("livraison") || m.includes("délai") || m.includes("delai")) {
    return {
      text: "Pour la livraison 🚚\n\n• Abidjan : 24-48h (1 500 FCFA)\n• Intérieur CI : 3-5 jours (3 500 FCFA)\n• Livraison gratuite dès 50 000 FCFA 🎉\n\nTu commandes depuis quelle commune ?",
    };
  }
  if (m.includes("retour") || m.includes("remboursement") || m.includes("échange")) {
    return {
      text: "Pas de souci ! 😊 Notre politique de retour :\n\n• 14 jours pour retourner un article\n• Article non porté, étiquettes intactes\n• Remboursement sous 3-5 jours ouvrables\n• Échange possible aussi\n\nPour initier un retour → WhatsApp : +225 07 07 00 00 00",
    };
  }
  if (m.includes("paiement") || m.includes("orange") || m.includes("wave") || m.includes("mtn")) {
    return {
      text: "On accepte tous les moyens de paiement CI ! 💳\n\n🟠 Orange Money\n🟡 MTN MoMo\n🔵 Wave\n🟢 Moov Money\n💳 Visa / Mastercard\n💵 Paiement à la livraison\n\nTous les paiements sont sécurisés via CinetPay !",
    };
  }
  if (m.includes("promo") || m.includes("réduction") || m.includes("solde")) {
    const promos = products.filter((p) => p.isPromo);
    return {
      text: "Voici nos meilleures promos actuelles ! 🔥 Jusqu'à -20% sur ces articles. Les stocks sont limités — profites-en vite !",
      products: promos,
    };
  }
  return {
    text: "Bonjour ! 👋 Je suis l'assistante de KidsBag CI. Je peux t'aider à :\n\n• Trouver une tenue pour une occasion\n• Choisir des bijoux selon ton budget\n• T'informer sur la livraison ou les retours\n• Te conseiller sur les tailles\n\nQu'est-ce qui te ferait plaisir ?",
    products: products.slice(0, 3),
  };
}

export function AIChatbot({ onViewProduct }: AIChatbotProps) {
  const { products } = useProducts();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Bienvenue sur KidsBag CI ! 👋 Je suis ton assistante mode. Comment puis-je t'aider aujourd'hui ?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: Date.now().toString(), role: "user", content: text, timestamp: new Date() }]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 500));
    const { text: resp, products: prods } = simulateResponse(text, products);
    setIsTyping(false);
    setMessages((m) => [...m, { id: (Date.now() + 1).toString(), role: "assistant", content: resp, products: prods, timestamp: new Date() }]);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#E91E8C] hover:bg-[#C4186F] text-white rounded-full shadow-xl flex items-center justify-center transition-colors ${isOpen ? "hidden" : ""}`}
      >
        <MessageCircle size={24} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#1A1A1A] rounded-full border-2 border-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[22rem] max-w-[calc(100vw-2rem)] h-[540px] max-h-[85vh] bg-[#FFF5FB] rounded-3xl shadow-2xl border border-[rgba(26,15,0,0.1)] flex flex-col overflow-hidden"
          >
            <div className="bg-[#E91E8C] text-white p-4 flex items-center gap-3">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                <Sparkles size={18} />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">Assistante KidsBag CI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-[#D4A017] rounded-full animate-pulse" />
                  <p className="text-white/80 text-xs">En ligne · Répond en 1 min</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${msg.role === "user" ? "bg-[#1A1A1A] text-white" : "bg-[#E91E8C]/20 text-[#E91E8C]"}`}>
                    {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`max-w-[80%] space-y-2 flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${msg.role === "user" ? "bg-[#1A1A1A] text-white rounded-tr-sm" : "bg-white text-[#1A1A1A] border border-[rgba(26,15,0,0.08)] rounded-tl-sm"}`}>
                      {msg.content}
                    </div>
                    {msg.products && msg.products.length > 0 && (
                      <div className="space-y-2 w-full">
                        {msg.products.map((product) => (
                          <button
                            key={product.id}
                            onClick={() => { onViewProduct(product); setIsOpen(false); }}
                            className="w-full flex items-center gap-3 bg-white border border-[rgba(26,15,0,0.08)] rounded-xl p-2.5 hover:border-[#E91E8C]/40 hover:shadow-sm transition-all text-left"
                          >
                            <img src={product.images[0]} alt={product.name} className="w-12 h-14 rounded-lg object-cover bg-[#FCE8F4] flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-[#1A1A1A] font-medium text-xs line-clamp-2 leading-snug">{product.name}</p>
                              <p className="text-[#E91E8C] font-bold text-xs mt-0.5">{formatPrice(product.price)}</p>
                            </div>
                            <ShoppingBag size={14} className="text-[#9B7A92] flex-shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#E91E8C]/20 text-[#E91E8C] flex items-center justify-center">
                    <Bot size={14} />
                  </div>
                  <div className="bg-white border border-[rgba(26,15,0,0.08)] rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} className="w-2 h-2 bg-[#E91E8C] rounded-full block" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <p className="text-[#9B7A92] text-xs mb-2">Suggestions rapides :</p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => sendMessage(s)} className="text-xs px-3 py-1.5 rounded-full bg-[#E91E8C]/10 text-[#E91E8C] hover:bg-[#E91E8C] hover:text-white transition-colors border border-[#E91E8C]/20">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 border-t border-[rgba(26,15,0,0.08)]">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                  placeholder="Pose ta question..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#FCE8F4] text-[#1A1A1A] placeholder:text-[#9B7A92] text-sm focus:outline-none focus:ring-2 focus:ring-[#E91E8C]/40"
                />
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => sendMessage(input)} disabled={!input.trim() || isTyping} className="w-10 h-10 bg-[#E91E8C] disabled:bg-[#9B7A92]/40 text-white rounded-xl flex items-center justify-center transition-colors">
                  <Send size={16} />
                </motion.button>
              </div>
              <p className="text-[#9B7A92] text-[10px] text-center mt-2">Propulsé par IA · KidsBag CI Assistant</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
