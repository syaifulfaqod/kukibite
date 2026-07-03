import React, { useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";

export const CartBadge: React.FC = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const controls = useAnimation();

  // Bouncing micro-interaction trigger when count increments
  useEffect(() => {
    if (cartCount > 0) {
      controls.start({
        scale: [1, 1.25, 0.9, 1.1, 1],
        rotate: [0, -12, 12, -6, 0],
        transition: { duration: 0.5, ease: "easeInOut" }
      });
    }
  }, [cartCount, controls]);

  return (
    <motion.button
      id="navbar-cart-icon"
      animate={controls}
      onClick={() => setIsCartOpen(true)}
      className="relative p-2.5 rounded-full hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel transition-colors duration-300 cursor-pointer"
      aria-label="Open Shopping Cart"
    >
      <ShoppingBag className="w-5 h-5" />
      
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.span
            key={cartCount}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.4, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-cookie-brown text-white dark:bg-caramel dark:text-[#1A100B] text-[10px] font-bold flex items-center justify-center shadow-md"
          >
            {cartCount}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
