import React from "react";
import { Heart, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND_CONFIG } from "../config";

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);


interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  likes: string;
  comments: string;
}

export const Gallery: React.FC = () => {
  const items: GalleryItem[] = [
    {
      id: 1,
      src: "/images/gallery_1.png",
      alt: "Assorted homemade cookies stacked beautifully in a ceramic bowl",
      likes: "248",
      comments: "14",
    },
    {
      id: 2,
      src: "/images/chocolate_chip.png",
      alt: "Perfect chocolate chip cookie closeup showing melted chocolate",
      likes: "185",
      comments: "9",
    },
    {
      id: 3,
      src: "/images/gallery_2.png",
      alt: "Close up of raw cookie dough scoops ready for the oven",
      likes: "312",
      comments: "25",
    },
    {
      id: 4,
      src: "/images/double_chocolate.png",
      alt: "Decadent double chocolate cookie loaded with white chocolate chunks",
      likes: "194",
      comments: "8",
    },
    {
      id: 5,
      src: "/images/gallery_3.png",
      alt: "A tray of hot chocolate chip cookies pulled fresh out of the oven",
      likes: "420",
      comments: "37",
    },
    {
      id: 6,
      src: "/images/matcha_cookies.png",
      alt: "Vibrant green matcha white chocolate cookie closeup",
      likes: "156",
      comments: "6",
    },
    {
      id: 7,
      src: "/images/gallery_4.png",
      alt: "Open premium cookie gift box wrapped with elegant brown ribbon",
      likes: "298",
      comments: "19",
    },
    {
      id: 8,
      src: "/images/red_velvet.png",
      alt: "Rich red velvet cookies displaying cream cheese swirl textures",
      likes: "172",
      comments: "11",
    },
  ];

  // Distribute items into columns for masonry layout (2 columns on mobile, 4 columns on desktop)
  const columns = [
    [items[0], items[4]], // Col 1
    [items[1], items[5]], // Col 2
    [items[2], items[6]], // Col 3
    [items[3], items[7]], // Col 4
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#FFF8F1] dark:bg-[#1A100B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-cookie-brown/70 dark:text-caramel/70 uppercase">
            #KukiBiteMoment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-cookie-brown dark:text-caramel mt-2 mb-4 font-poppins">
            Sweet Moments on Instagram
          </h2>
          <p className="font-inter text-base text-cookie-text/75 dark:text-warm-bg/75 mb-6">
            Tag us in your photos and share your sweet happiness! Follow our feed for daily updates.
          </p>
          <a
            href={BRAND_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cookie-brown dark:text-caramel font-semibold text-sm hover:underline cursor-pointer"
          >
            <Instagram className="w-4 h-4" />
            {BRAND_CONFIG.instagramHandle}
          </a>
        </div>

        {/* Masonry Layout Grid */}
        <div className="flex flex-wrap -mx-2 sm:-mx-3">
          {/* Columns map */}
          {columns.map((column, colIdx) => (
            <div
              key={colIdx}
              className="w-1/2 lg:w-1/4 px-2 sm:px-3 flex flex-col gap-4 sm:gap-6 mb-4 sm:mb-0"
            >
              {column.map((item, itemIdx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: (colIdx * 2 + itemIdx) * 0.05 }}
                  className="relative rounded-3xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 aspect-[3/4] sm:aspect-auto"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                    <Instagram className="w-7 h-7 mb-4 text-[#FFE6B5]" />
                    <div className="flex gap-6 font-poppins text-sm font-bold">
                      <span className="flex items-center gap-1.5 hover:text-[#FFE6B5] transition-colors cursor-pointer">
                        <Heart className="w-5 h-5 fill-current" />
                        {item.likes}
                      </span>
                      <span className="flex items-center gap-1.5 hover:text-[#FFE6B5] transition-colors cursor-pointer">
                        <MessageCircle className="w-5 h-5 fill-current" />
                        {item.comments}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
