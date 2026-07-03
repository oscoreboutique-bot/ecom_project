import { Phone, MapPin, Mail, Instagram, Facebook, MessageCircle } from "lucide-react";

type FooterProps = {
  onNavigate: (page: string) => void;
};

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-14 pb-8 mt-0">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

        {/* Brand */}
        <div>
          <div className="mb-4" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700 }}>
            <span style={{ color: "#E91E8C" }}>Labo</span>
            <span className="text-white">otik</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed mb-4">
            La boutique spécialisée en sacs et bagages pour enfants en Côte d'Ivoire. Qualité, sécurité et fun garantis pour vos petits.
          </p>
          <div className="flex gap-3">
            {[
              {
                icon: <Facebook size={16} />,
                label: "Facebook",
                href: "https://web.facebook.com/www.Labootik.ci",
              },
              {
                icon: <Instagram size={16} />,
                label: "Instagram",
                href: "https://www.instagram.com/labootik.ci/",
              },
              {
                icon: <MessageCircle size={16} />,
                label: "WhatsApp",
                href: "https://wa.me/2250769688006",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#E91E8C] flex items-center justify-center transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Catégories */}
        <div>
          <h4 className="font-semibold text-white mb-4">Nos Catégories</h4>
          <ul className="space-y-2">
            {[
              " Maternelle (2-5 ans)",
              " Primaire (6-10 ans)",
              " Collège (11-14 ans)",
              " Bagages & Trolleys",
              " Sacs de Sport",
              " Sacs Goûter & Repas",
            ].map((cat) => (
              <li key={cat}>
                <button onClick={() => onNavigate("catalog")} className="text-sm text-white/60 hover:text-[#E91E8C] transition-colors">
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Liens utiles */}
        <div>
          <h4 className="font-semibold text-white mb-4">Informations</h4>
          <ul className="space-y-2">
            {[
              { label: "À propos", page: "blog" },
              { label: "Blog & Conseils", page: "blog" },
              { label: "FAQ", page: "faq" },
              { label: "Suivi de commande", page: "tracking" },
              { label: "Mon compte", page: "account" },
            ].map((link) => (
              <li key={link.label}>
                <button onClick={() => onNavigate(link.page)} className="text-sm text-white/60 hover:text-[#E91E8C] transition-colors">
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5 text-sm text-white/60">
              <Phone size={15} className="mt-0.5 text-[#E91E8C] flex-shrink-0" />
              <span>+225 07 69 68 80 06<br />Lun–Sam 8h–20h</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/60">
              <MapPin size={15} className="mt-0.5 text-[#E91E8C] flex-shrink-0" />
              <span>Abidjan, Côte d'Ivoire<br />Cocody Faya</span>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-white/60">
              <Mail size={15} className="mt-0.5 text-[#E91E8C] flex-shrink-0" />
              <span>labootikcontact@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/40 text-xs">© 2026 Labootik — Tous droits réservés</p>
        <div className="flex items-center gap-4">
          <span className="text-white/40 text-xs">Paiement sécurisé</span>
          <div className="flex gap-2">
            {["Orange Money", "MTN MoMo", "Wave", "Visa"].map((p) => (
              <span key={p} className="bg-white/10 text-white/60 text-[10px] px-2 py-1 rounded-md">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
