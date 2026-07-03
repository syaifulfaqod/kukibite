import React, { useEffect, useState } from "react";
import { Sparkles, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "../config";

export const SpecialOffer: React.FC = () => {
  // Real ticking countdown for a 24-hour visual promo cycle
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset countdown to simulate a daily deal
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  return (
    <section id="special-offer" className="py-20 bg-[#FFF8F1] dark:bg-[#1A100B] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-caramel/10 dark:bg-caramel/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-cookie-brown/10 dark:bg-cookie-brown/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-cookie-brown to-[#70482B] dark:from-[#3D2517] dark:to-[#261811] text-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-2xl relative overflow-hidden border border-white/10 dark:border-white/5"
        >
          {/* Sparkles / Details inside banner */}
          <div className="absolute top-6 left-6 opacity-20 text-white animate-pulse">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="absolute bottom-6 right-6 opacity-25 text-white animate-bounce">
            <Sparkles className="w-12 h-12" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Promo Text */}
            <div className="text-left relative z-20">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-caramel dark:text-caramel font-semibold text-xs tracking-wider uppercase mb-4">
                🔥 Limited Time Deal
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins mb-4 leading-tight">
                Buy 2 Boxes <br />
                <span className="text-[#FFE6B5]">Get 10% OFF</span>
              </h2>
              <p className="text-sm sm:text-base text-white/80 font-inter mb-8 max-w-md">
                Indulge in your favorite flavors or mix-and-match a custom gift box. Claim this promotion today and enjoy freshly baked cookies delivered right to your door.
              </p>

              {/* CTA Button */}
              <a
                href={BRAND_CONFIG.whatsappUrl("Halo Kuki Bite! Saya ingin mengambil promo Buy 2 Boxes Get 10% OFF.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                Claim Promotion
              </a>
            </div>

            {/* Visual Countdown Timer */}
            <div className="flex flex-col items-center justify-center bg-white/5 dark:bg-black/15 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md relative z-20">
              <p className="text-xs uppercase tracking-widest text-[#FFE6B5] font-bold mb-4">
                Offer Ends In
              </p>

              <div className="flex items-center gap-4 sm:gap-6">
                {/* Hours */}
                <div className="text-center">
                  <div className="w-14 h-16 sm:w-16 sm:h-20 bg-white text-cookie-brown dark:bg-[#1A100B] dark:text-caramel rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-poppins shadow-lg">
                    {formatNumber(timeLeft.hours)}
                  </div>
                  <span className="block text-[10px] sm:text-xs text-white/70 mt-2 uppercase font-medium">
                    Hours
                  </span>
                </div>

                <span className="text-2xl sm:text-3xl font-bold font-poppins text-white/50 -mt-6">:</span>

                {/* Minutes */}
                <div className="text-center">
                  <div className="w-14 h-16 sm:w-16 sm:h-20 bg-white text-cookie-brown dark:bg-[#1A100B] dark:text-caramel rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-poppins shadow-lg">
                    {formatNumber(timeLeft.minutes)}
                  </div>
                  <span className="block text-[10px] sm:text-xs text-white/70 mt-2 uppercase font-medium">
                    Mins
                  </span>
                </div>

                <span className="text-2xl sm:text-3xl font-bold font-poppins text-white/50 -mt-6">:</span>

                {/* Seconds */}
                <div className="text-center">
                  <div className="w-14 h-16 sm:w-16 sm:h-20 bg-white text-cookie-brown dark:bg-[#1A100B] dark:text-caramel rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-poppins shadow-lg">
                    {formatNumber(timeLeft.seconds)}
                  </div>
                  <span className="block text-[10px] sm:text-xs text-white/70 mt-2 uppercase font-medium">
                    Secs
                  </span>
                </div>
              </div>

              {/* Promo code badge */}
              <div className="mt-6 px-4 py-1.5 rounded-full bg-white/10 border border-white/5 text-[10px] sm:text-xs font-semibold text-white/90">
                Use code: <span className="text-[#FFE6B5] font-bold">KUKIBYTE10</span> on WhatsApp
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
