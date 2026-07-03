import { Home, Grid, ShoppingBag, User, Search } from "lucide-react";
import { useCartStore } from "../store/cartStore";

type Page = "home" | "catalog" | "product" | "checkout" | "admin" | "account" | "blog" | "faq" | "tracking";

type MobileNavProps = {
  currentPage: Page;
  onNavigate: (page: Page) => void;
};

const navItems = [
  { page: "home" as Page, icon: Home, label: "Accueil" },
  { page: "catalog" as Page, icon: Grid, label: "Catalogue" },
  { page: "account" as Page, icon: Search, label: "Recherche" },
  { page: "account" as Page, icon: User, label: "Compte" },
];

export function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  const { count, toggleCart } = useCartStore();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[rgba(233,30,140,0.12)] z-50 lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ page, icon: Icon, label }) => {
          const active = currentPage === page;
          return (
            <button
              key={label}
              onClick={() => onNavigate(page)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-colors ${
                active ? "text-[#E91E8C]" : "text-[#9B7A92]"
              }`}
            >
              <Icon size={22} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
        <button
          onClick={toggleCart}
          className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[#9B7A92] relative"
        >
          <ShoppingBag size={22} />
          {count() > 0 && (
            <span className="absolute top-0.5 right-1 bg-[#E91E8C] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
              {count()}
            </span>
          )}
          <span className="text-[10px] font-medium">Panier</span>
        </button>
      </div>
    </div>
  );
}
