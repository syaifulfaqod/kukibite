import React, { useRef } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { type Product } from "../data/products";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart, triggerFlyAnimation } = useCart();
  const imageRef = useRef<HTMLImageElement>(null);

  const formatPrice = (val: number) => {
    return "Rp " + val.toLocaleString("id-ID");
  };

  const handleAddToCart = () => {
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      triggerFlyAnimation(product, rect);
    } else {
      addToCart(product);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-[#261811] rounded-3xl border border-cookie-brown/10 dark:border-caramel/10 overflow-hidden premium-shadow group flex flex-col justify-between"
    >
      {/* Product Image Wrapper */}
      <div className="relative overflow-hidden aspect-[4/3] w-full bg-[#FFF8F1] dark:bg-[#1A100B]">
        {/* Badges */}
        {product.badge && (
          <span className="absolute top-4 left-4 z-10 px-3 py-1 text-[10px] font-bold tracking-wider uppercase text-white bg-cookie-brown dark:bg-caramel dark:text-[#1A100B] rounded-full shadow-md">
            {product.badge}
          </span>
        )}

        <img
          ref={imageRef}
          src={product.image}
          alt={`${product.name} premium homemade cookie`}
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Overlay Hover Effect */}
        <div className="absolute inset-0 bg-cookie-brown/10 dark:bg-caramel/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          {/* Title and Rating */}
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-poppins text-lg font-bold text-cookie-brown dark:text-caramel">
              {product.name}
            </h3>
            <span className="text-sm font-semibold text-cookie-brown dark:text-caramel">
              ★ 4.9
            </span>
          </div>

          {/* Description */}
          <p className="font-inter text-xs text-cookie-text/70 dark:text-warm-bg/70 leading-relaxed mb-6">
            {product.description}
          </p>
        </div>

        {/* Action / Price */}
        <div className="flex justify-between items-center mt-auto border-t border-cookie-brown/5 dark:border-caramel/5 pt-4">
          <div>
            <span className="block text-[10px] uppercase font-bold tracking-wider text-cookie-text/40 dark:text-warm-bg/40">
              Price
            </span>
            <span className="font-poppins text-base font-bold text-cookie-brown dark:text-caramel">
              {formatPrice(product.price)} <span className="text-xs font-normal text-cookie-text/50 dark:text-warm-bg/50">/ pcs</span>
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 bg-cookie-brown hover:bg-cookie-brown/90 dark:bg-caramel dark:hover:bg-caramel/90 text-white dark:text-[#1A100B] px-4 py-2.5 rounded-full font-semibold text-xs transition-all duration-300 shadow-sm hover:shadow hover:-translate-y-0.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};
