import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { BRAND_CONFIG } from "../config";
import { CartBadge } from "./CartBadge";
import { useCart } from "../context/CartContext";

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { setIsCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Best Sellers", href: "#best-sellers" },
    { name: "Promo", href: "#special-offer" },
    { name: "How to Order", href: "#how-to-order" },
    { name: "Gallery", href: "#gallery" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-45 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-[#1A100B]/85 glass-effect py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-10 h-10 rounded-full bg-cookie-brown dark:bg-caramel flex items-center justify-center font-poppins text-lg font-bold text-[#FFF8F1] dark:text-[#1A100B] group-hover:rotate-12 transition-transform duration-300">
              KB
            </span>
            <span className="font-poppins text-xl font-bold tracking-tight text-cookie-brown dark:text-caramel">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {/* Links */}
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-inter text-sm font-medium text-cookie-text/80 dark:text-warm-bg/80 hover:text-cookie-brown dark:hover:text-caramel transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel transition-colors duration-300 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Shopping Cart Badge Trigger */}
              <CartBadge />

              {/* Primary Cart Opener Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="bg-cookie-brown hover:bg-cookie-brown/90 dark:bg-caramel dark:hover:bg-caramel/90 text-white dark:text-[#1A100B] px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>

          {/* Mobile Hamburguer and theme toggle */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle for mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel transition-colors duration-300"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart Badge for Mobile */}
            <CartBadge />

            {/* Menu trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel transition-colors duration-300"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white dark:bg-[#1A100B] border-b border-cookie-brown/10 dark:border-caramel/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-inter text-base font-medium py-2 px-3 rounded-lg hover:bg-cookie-brown/5 dark:hover:bg-caramel/5 text-cookie-text/90 dark:text-warm-bg/90 hover:text-cookie-brown dark:hover:text-caramel transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsCartOpen(true);
                }}
                className="flex items-center justify-center gap-2 bg-cookie-brown dark:bg-caramel text-white dark:text-[#1A100B] py-3 rounded-xl font-semibold text-base transition-all duration-300 shadow-md mt-2 cursor-pointer"
              >
                View Shopping Cart
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
