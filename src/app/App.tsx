import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { CatalogPage } from "./components/CatalogPage";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutPage } from "./components/CheckoutPage";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminLogin } from "./components/AdminLogin";
import { AccountPage } from "./components/AccountPage";
import { AIChatbot } from "./components/AIChatbot";
import { MobileNav } from "./components/MobileNav";
import { SearchOverlay } from "./components/SearchOverlay";
import { BlogPage } from "./components/BlogPage";
import { FAQPage } from "./components/FAQPage";
import { OrderTracking } from "./components/OrderTracking";
import { PWAInstallPrompt } from "./components/PWAInstallPrompt";
import { clearAdminSession, loadAdminSession } from "./data/adminAuth";
import { ProductsProvider } from "./context/ProductsContext";
import type { Product } from "./data/products";
import "../styles/fonts.css";

export type AppPage =
  | "home"
  | "catalog"
  | "product"
  | "checkout"
  | "admin"
  | "login"
  | "account"
  | "blog"
  | "faq"
  | "tracking";

export default function App() {
  const [page, setPage] = useState<AppPage>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{ email: string; name: string } | null>(null);

  useEffect(() => {
    setAdminUser(loadAdminSession());
  }, []);

  const navigate = (target: AppPage | string, _data?: unknown) => {
    if (target === "admin" && !adminUser) {
      setPage("login");
      return;
    }

    if (target === "login" && adminUser) {
      setPage("admin");
      return;
    }

    setPage(target as AppPage);
    if (target !== "product") setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAdminLoginSuccess = (email: string, name: string) => {
    setAdminUser({ email, name });
    setPage("admin");
  };

  const handleAdminLogout = () => {
    clearAdminSession();
    setAdminUser(null);
    setPage("home");
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isFullscreen = page === "admin" || page === "checkout" || page === "login";

  return (
    <ProductsProvider>
      <div className="min-h-screen bg-[#FFF5FB] pb-20 lg:pb-0">
        {!isFullscreen && (
          <Navbar currentPage={page} onNavigate={(p) => navigate(p)} />
        )}

      <CartDrawer onCheckout={() => navigate("checkout")} />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onViewProduct={(p) => { handleViewProduct(p); setSearchOpen(false); }}
        onGoToCatalog={() => { navigate("catalog"); setSearchOpen(false); }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={page + (selectedProduct?.id ?? "")}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {page === "home" && (
            <HomePage onNavigate={navigate} onViewProduct={handleViewProduct} />
          )}
          {page === "catalog" && (
            <CatalogPage onViewProduct={handleViewProduct} />
          )}
          {page === "product" && selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              onBack={() => navigate("catalog")}
              onViewProduct={handleViewProduct}
            />
          )}
          {page === "checkout" && (
            <CheckoutPage onBack={() => navigate("home")} />
          )}
          {page === "admin" && adminUser && (
            <AdminDashboard onBack={() => navigate("home")} onLogout={handleAdminLogout} />
          )}
          {page === "admin" && !adminUser && (
            <AdminLogin onSuccess={handleAdminLoginSuccess} onBack={() => navigate("home")} />
          )}
          {page === "login" && (
            <AdminLogin onSuccess={handleAdminLoginSuccess} onBack={() => navigate("home")} />
          )}
          {page === "account" && (
            <AccountPage onNavigate={navigate} onViewProduct={handleViewProduct} />
          )}
          {page === "blog" && <BlogPage onNavigate={navigate} />}
          {page === "faq" && <FAQPage onNavigate={navigate} />}
          {page === "tracking" && <OrderTracking onBack={() => navigate("account")} />}
        </motion.div>
      </AnimatePresence>

      {!isFullscreen && <Footer onNavigate={navigate} />}
      {!isFullscreen && <MobileNav currentPage={page} onNavigate={(p) => navigate(p)} />}
      {!isFullscreen && <AIChatbot onViewProduct={handleViewProduct} />}
      <PWAInstallPrompt />
    </div>
    </ProductsProvider>
  );
}
