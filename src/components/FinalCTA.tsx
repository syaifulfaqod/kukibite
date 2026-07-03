import React from "react";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "../config";

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Background Image with Dark Vignette */}
      <div className="absolute inset-0 z-10 bg-black/60" />
      <img
        src="/images/hero_cookies.png"
        alt="Delicious homemade cookies fresh background"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        loading="lazy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#FFE6B5] font-semibold text-xs tracking-wider uppercase mb-6">
            Baking Fresh Today
          </span>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight font-poppins">
            Ready to Taste Happiness?
          </h2>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-10 leading-relaxed font-inter">
            Order your favorite cookies today and enjoy freshly baked goodness delivered straight to your doorstep. Perfect for coffee pairing, sharing, or self-indulgence.
          </p>

          {/* Large WhatsApp CTA Button */}
          <a
            href={BRAND_CONFIG.whatsappUrl("Halo Kuki Bite! Saya ingin memesan cookies segar sekarang. Tolong tunjukkan menu paketnya.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba59] text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-green-500/20 hover:-translate-y-1 cursor-pointer"
          >
            <ShoppingBag className="w-6 h-6" />
            Order via WhatsApp
          </a>

          {/* Delivery Note */}
          <p className="text-xs text-white/50 mt-4 font-inter">
            Secure packaging guaranteed. Available for instant & same-day delivery.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
