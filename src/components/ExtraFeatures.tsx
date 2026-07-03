import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND_CONFIG } from "../config";

export const ExtraFeatures: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Monitor scroll height
  useEffect(() => {
    const handleScroll = () => {
      // Back to top button visibility
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800); // 1.8 seconds loading experience
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8F1] dark:bg-[#1A100B]"
          >
            {/* Spinning Cookie-like Loader */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="relative w-20 h-20 mb-6 flex items-center justify-center"
            >
              {/* Outer Cookie Circle */}
              <div className="w-16 h-16 rounded-full border-4 border-dashed border-cookie-brown dark:border-caramel flex items-center justify-center">
                {/* Chocolate chips representation */}
                <div className="w-2 h-2 rounded-full bg-cookie-brown dark:bg-caramel absolute top-4 left-6" />
                <div className="w-2.5 h-2.5 rounded-full bg-cookie-brown dark:bg-caramel absolute bottom-4 right-5" />
                <div className="w-2 h-2 rounded-full bg-cookie-brown dark:bg-caramel absolute top-10 right-4" />
                <div className="w-3 h-3 rounded-full bg-cookie-brown dark:bg-caramel absolute top-7 left-9" />
              </div>
            </motion.div>

            {/* Brand Logo and Text */}
            <motion.h1
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-3xl font-extrabold text-cookie-brown dark:text-caramel tracking-wide font-poppins"
            >
              {BRAND_CONFIG.name}
            </motion.h1>

            {/* Baking status text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
              className="mt-2 text-sm text-cookie-brown/70 dark:text-caramel/70 font-medium"
            >
              Baking your sweet experience...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[4px] z-50 bg-cookie-brown/10 dark:bg-caramel/10">
        <div
          className="h-full bg-cookie-brown dark:bg-caramel scroll-bar-indicator"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Buttons in Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              onClick={scrollToTop}
              className="p-3.5 rounded-full bg-white dark:bg-cookie-brown shadow-xl text-cookie-brown dark:text-warm-bg border border-cookie-brown/10 dark:border-caramel/10 hover:bg-cookie-brown hover:text-white dark:hover:bg-caramel transition-all duration-300 group cursor-pointer"
              aria-label="Back to Top"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Sticky Floating WhatsApp Button */}
        <motion.a
          href={BRAND_CONFIG.whatsappUrl("Halo Kuki Bite! Saya ingin memesan kue kering homemade premium yang lezat.")}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#20ba59] transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Order via WhatsApp"
        >
          {/* Pulsing halo effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
          
          <svg
            className="w-6 h-6 relative z-10 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.384 9.86-9.778.002-2.613-1.008-5.07-2.846-6.912-1.837-1.84-4.293-2.85-6.907-2.85-5.443 0-9.859 4.386-9.863 9.78-.001 1.748.459 3.456 1.331 4.973l-1.013 3.705 3.823-.996zM17.16 14.34c-.282-.14-.1.666-.35-.7-.282-.14-1.664-.82-1.923-.914-.258-.094-.446-.14-.633.14-.188.28-.728.914-.89 1.09-.164.18-.328.2-.61.06-.282-.14-1.194-.44-2.274-1.402-.84-.75-1.407-1.678-1.572-1.96-.164-.28-.018-.43.123-.57.127-.126.282-.328.423-.492.14-.164.188-.28.282-.47.094-.187.047-.35-.023-.49-.07-.14-.633-1.523-.867-2.086-.228-.548-.46-.473-.633-.482-.164-.008-.352-.01-.54-.01-.188 0-.492.07-.75.35-.258.28-1 .977-1 2.38 0 1.402 1.02 2.754 1.162 2.94.143.188 2.007 3.066 4.863 4.297.68.293 1.21.469 1.62.6.68.217 1.3.186 1.79.112.547-.082 1.664-.68 1.9-.1337.237-.656.237-1.22 0-.14-.07-.282-.258-.422z" />
          </svg>
        </motion.a>
      </div>
    </>
  );
};
