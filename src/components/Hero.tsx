import React from "react";
import { Star, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "../config";

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FFE6B5]/30 to-transparent dark:from-[#261811]/20 dark:to-transparent">
      {/* Floating Cookie Decorations */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {/* Floating Cookie 1 */}
        <div className="absolute top-20 left-[5%] animate-float-slow opacity-20 dark:opacity-10 hidden md:block">
          <svg className="w-16 h-16 fill-cookie-brown" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#8B5E3C" strokeWidth="4" fill="#D9A066" />
            <circle cx="35" cy="35" r="5" fill="#5C3A21" />
            <circle cx="65" cy="40" r="6" fill="#5C3A21" />
            <circle cx="45" cy="65" r="4" fill="#5C3A21" />
            <circle cx="60" cy="60" r="5" fill="#5C3A21" />
            <circle cx="28" cy="55" r="5" fill="#5C3A21" />
          </svg>
        </div>

        {/* Floating Cookie 2 */}
        <div className="absolute bottom-20 left-[10%] animate-float-medium opacity-25 dark:opacity-15 hidden md:block">
          <svg className="w-12 h-12 fill-cookie-brown" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#8B5E3C" strokeWidth="3" fill="#FFE6B5" />
            <circle cx="40" cy="30" r="4" fill="#8B5E3C" />
            <circle cx="60" cy="45" r="5" fill="#8B5E3C" />
            <circle cx="35" cy="55" r="5" fill="#8B5E3C" />
            <circle cx="55" cy="65" r="4" fill="#8B5E3C" />
          </svg>
        </div>

        {/* Floating Cookie 3 */}
        <div className="absolute top-24 right-[10%] animate-float-fast opacity-20 dark:opacity-10">
          <svg className="w-14 h-14 fill-cookie-brown" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#8B5E3C" strokeWidth="4" fill="#D9A066" />
            <circle cx="30" cy="40" r="6" fill="#2F2F2F" />
            <circle cx="70" cy="35" r="5" fill="#2F2F2F" />
            <circle cx="45" cy="65" r="5" fill="#2F2F2F" />
            <circle cx="60" cy="55" r="6" fill="#2F2F2F" />
          </svg>
        </div>

        {/* Sparkles / Stars */}
        <div className="absolute top-1/3 left-[45%] animate-pulse opacity-40 text-caramel">
          <Star className="w-6 h-6 fill-current" />
        </div>
        <div className="absolute bottom-1/3 right-[5%] animate-pulse opacity-45 text-cookie-brown">
          <Star className="w-8 h-8 fill-current" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            {/* Tagline Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cookie-brown/10 dark:bg-caramel/10 text-cookie-brown dark:text-caramel font-semibold text-xs tracking-wider uppercase mb-6">
              <Star className="w-3.5 h-3.5 fill-current" />
              100% Homemade & Freshly Baked
            </span>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-cookie-brown dark:text-caramel leading-tight mb-6">
              Every Bite Feels Like <br className="hidden sm:inline" />
              <span className="text-[#A26E47] dark:text-[#E6B380] relative">
                Happiness
                <span className="absolute bottom-1.5 left-0 w-full h-[6px] bg-caramel/30 dark:bg-caramel/20 rounded-full" />
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-cookie-text/80 dark:text-warm-bg/85 font-inter leading-relaxed max-w-xl mb-8">
              Premium homemade cookies baked with love using high-quality ingredients. Perfect for gifts, coffee breaks, and sharing with the people you love.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href={BRAND_CONFIG.whatsappUrl("Halo Kuki Bite! Saya melihat promo di website dan ingin memesan cookies.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-cookie-brown hover:bg-cookie-brown/90 dark:bg-caramel dark:hover:bg-caramel/90 text-white dark:text-[#1A100B] px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                Order via WhatsApp
              </a>
              <a
                href="#best-sellers"
                className="flex items-center justify-center gap-2 border-2 border-cookie-brown/20 dark:border-caramel/30 hover:border-cookie-brown hover:bg-cookie-brown/5 dark:hover:border-caramel dark:hover:bg-caramel/5 text-cookie-brown dark:text-caramel px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 cursor-pointer"
              >
                Explore Our Cookies
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-cookie-brown/10 dark:border-caramel/10 pt-8 max-w-lg">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-cookie-brown dark:text-caramel font-poppins">
                  ★★★★★
                </p>
                <p className="text-xs sm:text-sm text-cookie-text/70 dark:text-warm-bg/70 mt-1">
                  Customer Rating
                </p>
              </div>
              <div className="border-l border-cookie-brown/10 dark:border-caramel/10 pl-4 sm:pl-6">
                <p className="text-xl sm:text-2xl font-extrabold text-cookie-brown dark:text-caramel font-poppins">
                  500+
                </p>
                <p className="text-xs sm:text-sm text-cookie-text/70 dark:text-warm-bg/70 mt-1">
                  Happy Customers
                </p>
              </div>
              <div className="border-l border-cookie-brown/10 dark:border-caramel/10 pl-4 sm:pl-6">
                <p className="text-xl sm:text-2xl font-extrabold text-cookie-brown dark:text-caramel font-poppins">
                  Fresh
                </p>
                <p className="text-xs sm:text-sm text-cookie-text/70 dark:text-warm-bg/70 mt-1">
                  Baked Everyday
                </p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            {/* Background glowing shape */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-caramel/10 dark:bg-caramel/5 blur-3xl" />
            
            {/* Image Wrapper */}
            <div className="relative rounded-2xl md:rounded-[2.5rem] overflow-hidden border border-cookie-brown/10 dark:border-caramel/10 shadow-2xl z-20 max-w-md lg:max-w-full aspect-[4/3] w-full">
              <img
                src="/images/hero_cookies.png"
                alt="Freshly baked homemade premium chocolate chip cookies stacked on a wooden plate"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                loading="eager"
              />
            </div>

            {/* Floating details */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 bg-white dark:bg-[#261811] p-4 rounded-2xl shadow-xl border border-cookie-brown/5 dark:border-caramel/5 hidden sm:flex items-center gap-3 z-30"
            >
              <div className="w-10 h-10 rounded-full bg-cookie-brown/10 dark:bg-caramel/10 flex items-center justify-center text-cookie-brown dark:text-caramel font-bold text-xl">
                🍪
              </div>
              <div className="text-left">
                <p className="font-poppins text-xs font-bold text-cookie-brown dark:text-caramel">
                  100% Butter
                </p>
                <p className="font-inter text-[10px] text-cookie-text/60 dark:text-warm-bg/60">
                  No preservatives added
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
