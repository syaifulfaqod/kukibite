import React, { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatarColor: string;
  initials: string;
}

export const Testimonials: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Amanda Rahardjo",
      role: "Young Professional",
      text: "The Chocolate Chip cookies are to die for! So soft and chewy, and the chocolate chunks are incredibly premium. Literally ordered 3 boxes in one week! Absolute happiness in every bite.",
      rating: 5,
      avatarColor: "bg-[#8B5E3C] text-white",
      initials: "AR",
    },
    {
      id: 2,
      name: "David Kurniawan",
      role: "College Student",
      text: "Matcha White Chocolate cookies are a solid 10/10. Not too sweet, rich earthy flavor, and perfect with my morning latte. Ordering through WhatsApp was super fast and easy!",
      rating: 5,
      avatarColor: "bg-[#D9A066] text-[#1A100B]",
      initials: "DK",
    },
    {
      id: 3,
      name: "Sarah & Family",
      role: "Dessert Lover / Mother",
      text: "We ordered the Lotus Biscoff cookies for my daughter's birthday dinner. Everyone loved them! The presentation was gorgeous, and you can tell they use real quality butter.",
      rating: 5,
      avatarColor: "bg-[#FFE6B5] text-cookie-brown",
      initials: "SF",
    },
    {
      id: 4,
      name: "Kevin Mahendra",
      role: "Gift Buyer",
      text: "Highly professional service. I sent a custom gift box of Red Velvet and Double Chocolate to a client, and they were blown away by the elegant packaging and mouthwatering taste.",
      rating: 5,
      avatarColor: "bg-[#A26E47] text-white",
      initials: "KM",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay functionality
  useEffect(() => {
    const slideInterval = setInterval(() => {
      handleNext();
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(slideInterval);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B] relative overflow-hidden">
      {/* Decorative quotes graphic in background */}
      <div className="absolute top-10 left-10 text-cookie-brown/5 dark:text-caramel/5 pointer-events-none hidden md:block">
        <Quote className="w-64 h-64 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase">
            Customer Love
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins">
            Reviews from Cookie Lovers
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="bg-white dark:bg-[#261811] border border-cookie-brown/10 dark:border-caramel/10 rounded-[2.5rem] p-8 sm:p-12 md:p-16 premium-shadow text-center w-full"
            >
              {/* Star Rating */}
              <div className="flex justify-center gap-1.5 mb-6 text-caramel">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-inter text-base sm:text-lg lg:text-xl text-cookie-text/80 dark:text-warm-bg/85 italic leading-relaxed mb-8 max-w-2xl mx-auto">
                "{reviews[activeIndex].text}"
              </p>

              {/* Customer Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-poppins font-bold text-sm shadow-md ${reviews[activeIndex].avatarColor}`}>
                  {reviews[activeIndex].initials}
                </div>
                <div className="text-left text-center sm:text-left">
                  <h4 className="font-poppins text-base font-bold text-cookie-brown dark:text-caramel">
                    {reviews[activeIndex].name}
                  </h4>
                  <p className="font-inter text-xs text-cookie-text/50 dark:text-warm-bg/50">
                    {reviews[activeIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons (Desktop only overlay) */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-16 z-20">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white dark:bg-[#261811] text-cookie-brown dark:text-caramel border border-cookie-brown/10 dark:border-caramel/10 shadow-lg hover:bg-cookie-brown hover:text-white dark:hover:bg-caramel dark:hover:text-[#1A100B] transition-all duration-300 cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-16 z-20">
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white dark:bg-[#261811] text-cookie-brown dark:text-caramel border border-cookie-brown/10 dark:border-caramel/10 shadow-lg hover:bg-cookie-brown hover:text-white dark:hover:bg-caramel dark:hover:text-[#1A100B] transition-all duration-300 cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2.5 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === activeIndex
                  ? "w-8 bg-cookie-brown dark:bg-caramel"
                  : "w-2.5 bg-cookie-brown/20 dark:bg-caramel/20"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
