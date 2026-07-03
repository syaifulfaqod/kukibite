import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider, useCart, type FlyingCookieType, type ToastType } from "./context/CartContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { BestSellers } from "./components/BestSellers";
import { SpecialOffer } from "./components/SpecialOffer";
import { Testimonials } from "./components/Testimonials";
import { HowToOrder } from "./components/HowToOrder";
import { Gallery } from "./components/Gallery";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { ExtraFeatures } from "./components/ExtraFeatures";
import { CartDrawer } from "./components/CartDrawer";

// Flying Cookie Animation Subcomponent
const FlyingCookieItem: React.FC<{ cookie: FlyingCookieType }> = ({ cookie }) => {
  const { removeFlyingCookie, addToCart, addToast } = useCart();
  const [endRect, setEndRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const target = document.getElementById("navbar-cart-icon");
    if (target) {
      setEndRect(target.getBoundingClientRect());
    }
  }, []);

  const handleAnimationComplete = () => {
    // 1. Actually add the item to cart (increments count & badge)
    addToCart(cookie.product);
    // 2. Add toast alert
    addToast("Added to cart 🍪");
    // 3. Remove flying instance
    removeFlyingCookie(cookie.id);
  };

  const startX = cookie.startRect.left;
  const startY = cookie.startRect.top;
  const startWidth = cookie.startRect.width || 60;
  const startHeight = cookie.startRect.height || 60;

  // Fallback targets if cart icon is not found (default upper right)
  const targetX = endRect ? endRect.left + endRect.width / 2 - startWidth / 2 : window.innerWidth - 100;
  const targetY = endRect ? endRect.top + endRect.height / 2 - startHeight / 2 : 20;

  return (
    <motion.img
      src={cookie.product.image}
      alt="Flying Cookie particle"
      initial={{
        position: "fixed",
        left: 0,
        top: 0,
        x: startX,
        y: startY,
        width: startWidth,
        height: startHeight,
        scale: 1,
        rotate: 0,
        opacity: 1,
        borderRadius: "9999px",
        zIndex: 9999,
        pointerEvents: "none",
        boxShadow: "0 10px 25px -5px rgba(139, 94, 60, 0.3)"
      }}
      animate={
        endRect
          ? {
              x: [startX, startX + (targetX - startX) * 0.4, targetX], // Smooth bezier curved flight
              y: [startY, startY - 120, targetY], // Arc upwards
              scale: [1, 1.25, 0.35], // slightly scale up at beginning, scale down at end
              rotate: [0, 180, 360], // rotation while flying
              opacity: [1, 1, 0.6], // natural fade as it hits the icon
            }
          : {}
      }
      transition={{
        duration: 0.75, // Animation duration ~750ms
        ease: [0.25, 1, 0.5, 1], // premium custom cubic-bezier ease-out curve
      }}
      onAnimationComplete={handleAnimationComplete}
    />
  );
};

// Success Toast Alert Subcomponent
const ToastItem: React.FC<{ toast: ToastType }> = ({ toast }) => {
  const { removeToast } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 3000); // 3 seconds auto-dismiss
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -40, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.15 } }}
      className="bg-cookie-brown text-white dark:bg-caramel dark:text-[#1A100B] px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-2.5 border border-white/10 dark:border-black/5 font-semibold text-sm z-50 pointer-events-auto"
    >
      <span className="text-base">✨</span>
      <span>{toast.message}</span>
    </motion.div>
  );
};

// Inner App component that consumes CartContext
const MainLayout: React.FC = () => {
  const { flyingCookies, toasts } = useCart();

  return (
    <div className="min-h-screen bg-warm-bg dark:bg-[#1A100B] text-cookie-text dark:text-warm-bg transition-colors duration-500 overflow-x-hidden select-none">
      {/* Extra Interactive elements like loaders, floating buttons */}
      <ExtraFeatures />

      {/* Cart drawer overlay panel */}
      <CartDrawer />

      {/* Header/Navbar */}
      <Navbar />

      {/* Main Contents */}
      <main>
        {/* Section 1 — Hero */}
        <Hero />

        {/* Section 2 — Why Choose Us */}
        <WhyChooseUs />

        {/* Section 3 — Best Sellers */}
        <BestSellers />

        {/* Section 4 — Special Offer */}
        <SpecialOffer />

        {/* Section 5 — Customer Reviews */}
        <Testimonials />

        {/* Section 6 — How to Order */}
        <HowToOrder />

        {/* Section 7 — Gallery */}
        <Gallery />

        {/* Section 8 — FAQ */}
        <FAQ />

        {/* Section 9 — Final CTA */}
        <FinalCTA />
      </main>

      {/* Section 10 — Footer */}
      <Footer />

      {/* Active Flying Cookies Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none">
        {flyingCookies.map((cookie) => (
          <FlyingCookieItem key={cookie.id} cookie={cookie} />
        ))}
      </div>

      {/* Active Success Toasts Overlay */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <MainLayout />
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
