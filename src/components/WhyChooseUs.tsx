import React from "react";
import { Flame, Sparkles, Gift, Truck } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-[#261811] p-8 rounded-3xl border border-cookie-brown/10 dark:border-caramel/10 premium-shadow hover:border-cookie-brown/20 dark:hover:border-caramel/20 transition-all duration-300 group text-center flex flex-col items-center"
    >
      {/* Icon Container */}
      <div className="w-16 h-16 rounded-2xl bg-cookie-brown/5 dark:bg-caramel/5 text-cookie-brown dark:text-caramel flex items-center justify-center mb-6 group-hover:bg-cookie-brown group-hover:text-white dark:group-hover:bg-caramel dark:group-hover:text-[#1A100B] transition-all duration-300">
        {icon}
      </div>

      {/* Card Info */}
      <h3 className="font-poppins text-lg font-bold text-cookie-brown dark:text-caramel mb-3">
        {title}
      </h3>
      <p className="font-inter text-sm text-cookie-text/70 dark:text-warm-bg/75 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Flame className="w-8 h-8" />,
      title: "Freshly Baked",
      description: "Baked in small batches fresh for every single order, ensuring they arrive soft, chewy, and warm.",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Premium Ingredients",
      description: "Made with 100% premium quality European butter, authentic vanilla extract, and rich chocolate chunks.",
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Perfect Gift",
      description: "Delicately packaged in beautiful, elegant, signature gift boxes perfect for birthdays, holidays, or sharing.",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast Delivery",
      description: "Quick order processing and highly secure, air-tight packaging to preserve freshness during transit.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase"
          >
            The Kuki Bite Standards
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins"
          >
            Why Choose Kuki Bite?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-inter text-base text-cookie-text/75 dark:text-warm-bg/75"
          >
            We take pride in our recipes and use only standard, high-quality baking methods to deliver unforgettable taste in every bite.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
