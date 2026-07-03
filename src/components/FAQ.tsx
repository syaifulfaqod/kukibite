import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const AccordionItem: React.FC<{ faq: FAQItem; isOpen: boolean; onToggle: () => void }> = ({
  faq,
  isOpen,
  onToggle,
}) => {
  return (
    <div className="border-b border-cookie-brown/10 dark:border-caramel/10 last:border-b-0 py-4">
      {/* Header Button */}
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center py-4 text-left font-poppins text-base font-bold text-cookie-brown dark:text-caramel hover:text-cookie-brown/80 dark:hover:text-caramel/80 transition-colors duration-300 focus:outline-none cursor-pointer"
      >
        <span className="flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-cookie-brown/40 dark:text-caramel/40 flex-shrink-0" />
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Answer Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="font-inter text-sm text-cookie-text/80 dark:text-warm-bg/80 leading-relaxed pl-8 pb-4 pr-4">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: "How long do cookies last?",
      answer:
        "Our cookies are baked fresh with no added artificial preservatives. They last up to 7 days in an airtight container at room temperature, and up to 2 weeks if stored in the refrigerator. For that fresh-out-of-the-oven experience, we recommend reheating them in a microwave for 10-15 seconds before eating!",
    },
    {
      question: "Do you accept custom gift boxes?",
      answer:
        "Yes, absolutely! We love custom requests. You can mix-and-match any assortment of our 6 premium flavors in custom boxes. We also provide customized tags, greetings cards, and ribbons for special occasions like birthdays, corporate gifts, holidays, or weddings. Send us a message on WhatsApp to discuss your custom packaging.",
    },
    {
      question: "Can I place a preorder?",
      answer:
        "Yes! For large events, corporate gifts, or specific holiday dates, we highly recommend placing a preorder at least 2 to 3 days in advance. This ensures we can lock in your baking slot and bake them fresh on the morning of your requested delivery date.",
    },
    {
      question: "How is delivery handled?",
      answer:
        "We ship our cookies using trusted local couriers (Instant, Same-Day, or Next-Day delivery options). Each box is individually sealed, bubble-wrapped, and packed in thick cardboard boxes to prevent shifting and ensure your cookies arrive in perfect, whole condition.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase">
            Have Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-[#261811] border border-cookie-brown/10 dark:border-caramel/10 rounded-[2.5rem] p-6 sm:p-10 premium-shadow"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
