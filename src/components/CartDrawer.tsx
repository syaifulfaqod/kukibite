import React, { useRef, useEffect } from "react";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { CartItem } from "./CartItem";
import { WhatsAppCheckoutButton } from "./WhatsAppCheckoutButton";

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, clearCart, cartTotal, cartCount } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen, setIsCartOpen]);

  // Click outside drawer to close
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
      setIsCartOpen(false);
    }
  };

  const formatPrice = (val: number) => {
    return "Rp " + val.toLocaleString("id-ID");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleOverlayClick}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          >
            {/* Drawer Content */}
            <motion.div
              ref={drawerRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="w-full max-w-md h-full bg-[#FFF8F1] dark:bg-[#1A100B] shadow-2xl flex flex-col justify-between border-l border-cookie-brown/10 dark:border-caramel/10 relative"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-cookie-brown/10 dark:border-caramel/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-cookie-brown dark:text-caramel" />
                  <h3 className="font-poppins text-lg font-bold text-cookie-brown dark:text-caramel">
                    Your Cart ({cartCount})
                  </h3>
                </div>
                
                <div className="flex items-center gap-2">
                  {cart.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="p-2 rounded-lg text-cookie-text/60 hover:text-red-500 hover:bg-cookie-brown/5 dark:text-warm-bg/60 dark:hover:text-red-400 dark:hover:bg-caramel/5 transition-all text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      title="Clear Cart"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear
                    </button>
                  )}
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 rounded-full hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel transition-colors cursor-pointer"
                    aria-label="Close Cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Body / Items List */}
              <div className="flex-grow overflow-y-auto p-6 no-scrollbar">
                {cart.length === 0 ? (
                  /* Empty Cart State */
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-cookie-brown/5 dark:bg-caramel/5 flex items-center justify-center text-3xl mb-4 animate-bounce">
                      🍪
                    </div>
                    <h4 className="font-poppins text-base font-bold text-cookie-brown dark:text-caramel mb-2">
                      Your cart is empty!
                    </h4>
                    <p className="font-inter text-xs text-cookie-text/60 dark:text-warm-bg/60 max-w-[240px] leading-relaxed mb-6">
                      Add some freshly baked premium cookies to get your sweet happiness started.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-cookie-brown hover:bg-cookie-brown/90 dark:bg-caramel dark:hover:bg-caramel/90 text-white dark:text-[#1A100B] px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 shadow-sm cursor-pointer"
                    >
                      Explore Our Menu
                    </button>
                  </div>
                ) : (
                  /* Cart Items */
                  <div className="flex flex-col">
                    {cart.map((item) => (
                      <CartItem key={item.product.id} item={item} />
                    ))}
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-cookie-brown/10 dark:border-caramel/10 bg-white/50 dark:bg-black/20 backdrop-blur-md">
                  {/* Totals Summary */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm font-medium text-cookie-text/60 dark:text-warm-bg/60">
                      <span>Total Items</span>
                      <span>{cartCount} pcs</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-cookie-brown dark:text-caramel pt-2 border-t border-cookie-brown/5 dark:border-caramel/5">
                      <span>Subtotal</span>
                      <span className="text-lg font-extrabold">{formatPrice(cartTotal)}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <WhatsAppCheckoutButton />

                  <p className="text-[10px] text-center text-cookie-text/40 dark:text-warm-bg/40 mt-4 leading-relaxed">
                    Fresh cookies are baked to order after payment confirmation. Shipping calculated at checkout.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
