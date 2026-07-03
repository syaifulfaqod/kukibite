import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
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

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CartProvider>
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
        </div>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
