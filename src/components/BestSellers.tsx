import React from "react";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "./ProductCard";

export const BestSellers: React.FC = () => {
  return (
    <section id="best-sellers" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase">
            Baked with Love
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins">
            Our Best Sellers
          </h2>
          <p className="font-inter text-base text-cookie-text/75 dark:text-warm-bg/75">
            Discover our signature flavors, freshly baked daily to satisfy your sweet tooth cravings. Order a box to share!
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
