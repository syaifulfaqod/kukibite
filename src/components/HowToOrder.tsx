import React from "react";
import { Search, MessageSquare, CreditCard, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";

export const HowToOrder: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <Search className="w-6 h-6" />,
      title: "Choose Cookies",
      description: "Browse our menu below and pick your favorite flavors, quantities, or gift box arrangements.",
    },
    {
      number: "02",
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Order on WhatsApp",
      description: "Click any order button to open a direct WhatsApp chat with us, pre-filled with your selection.",
    },
    {
      number: "03",
      icon: <CreditCard className="w-6 h-6" />,
      title: "Confirm Payment",
      description: "Complete your payment securely via Bank Transfer or digital wallet (QRIS/E-Wallet).",
    },
    {
      number: "04",
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Baked & Delivered",
      description: "Our bakers immediately prepare your fresh batch, pack them securely, and dispatch them to you.",
    },
  ];

  return (
    <section id="how-to-order" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins">
            How to Order Your Cookies
          </h2>
          <p className="font-inter text-base text-cookie-text/75 dark:text-warm-bg/75">
            Four simple steps to get warm, freshly baked premium homemade goodness delivered straight to your doorstep.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Horizontal line connector for desktop */}
          <div className="hidden lg:block absolute top-[68px] left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-cookie-brown/10 via-cookie-brown/40 to-cookie-brown/10 dark:from-caramel/10 dark:via-caramel/40 dark:to-caramel/10 z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-20">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Circle with Icon */}
                <div className="relative w-24 h-24 rounded-full bg-white dark:bg-[#261811] border-2 border-cookie-brown/10 dark:border-caramel/10 flex items-center justify-center mb-6 premium-shadow group-hover:border-cookie-brown dark:group-hover:border-caramel transition-all duration-300">
                  {/* Step Number Tag */}
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-cookie-brown dark:bg-caramel text-white dark:text-[#1A100B] font-poppins text-xs font-bold flex items-center justify-center shadow-md">
                    {step.number}
                  </span>
                  
                  {/* Icon */}
                  <div className="text-cookie-brown dark:text-caramel group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Step Content */}
                <h3 className="font-poppins text-lg font-bold text-cookie-brown dark:text-caramel mb-2">
                  {step.title}
                </h3>
                <p className="font-inter text-xs text-cookie-text/70 dark:text-warm-bg/70 leading-relaxed max-w-[240px]">
                  {step.description}
                </p>

                {/* Arrow indicator for Mobile / Tablet */}
                {index < 3 && (
                  <div className="lg:hidden mt-8 text-cookie-brown/25 dark:text-caramel/25 font-poppins text-2xl font-bold animate-pulse">
                    ↓
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
