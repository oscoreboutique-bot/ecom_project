import { useState, useEffect } from "react";
import { X, Download, Wifi, Zap, Bell } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const wasDismissed = localStorage.getItem("pwa-dismissed");
    if (wasDismissed) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show after 8 seconds of browsing
      setTimeout(() => setShowBanner(true), 8000);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Simulate for demo (show after 6s in environments without beforeinstallprompt)
    const timer = setTimeout(() => {
      if (!deferredPrompt) setShowBanner(true);
    }, 6000);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
      clearTimeout(timer);
    };
  }, [deferredPrompt]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setInstalled(true);
        setShowBanner(false);
      }
    } else {
      // Fallback: show instructions
      setInstalled(true);
      setShowBanner(false);
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    setShowBanner(false);
    localStorage.setItem("pwa-dismissed", "true");
  };

  if (dismissed || installed) return null;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-24 lg:bottom-6 left-4 right-4 z-40 max-w-sm mx-auto lg:left-auto lg:right-6 lg:mx-0"
        >
          <div className="bg-[#1A1A1A] text-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Top bar */}
            <div className="bg-[#E91E8C] px-4 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-[#E91E8C] font-bold text-xs" style={{ fontFamily: "var(--font-display)" }}>LB</span>
                </div>
                <span className="text-white font-bold text-sm">La Bootik</span>
              </div>
              <button onClick={handleDismiss} className="text-white/80 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="p-5">
              <h3
                className="text-white mb-1"
                style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700 }}
              >
                Installe l'app La Bootik 📱
              </h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                Accède à ta boutique préférée même sans connexion — plus rapide, plus fluide, toujours disponible.
              </p>

              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { icon: Wifi, label: "Offline" },
                  { icon: Zap, label: "Rapide" },
                  { icon: Bell, label: "Alertes" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="bg-white/10 rounded-xl p-2.5 text-center">
                    <Icon size={16} className="text-[#D4A017] mx-auto mb-1" />
                    <p className="text-white/80 text-xs">{label}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleInstall}
                  className="flex-1 bg-[#E91E8C] hover:bg-[#C4186F] text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                >
                  <Download size={15} />
                  Installer gratuitement
                </button>
                <button
                  onClick={handleDismiss}
                  className="px-4 py-3 text-white/50 hover:text-white/80 text-sm transition-colors"
                >
                  Pas maintenant
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
