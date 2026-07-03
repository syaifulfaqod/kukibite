import React from "react";
import { MessageCircle, Mail, Clock, MapPin, Map } from "lucide-react";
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

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cookie-brown text-white dark:bg-[#150B07] border-t border-white/5 dark:border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-left">
          {/* Brand Info */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-6 group">
              <span className="w-10 h-10 rounded-full bg-white dark:bg-caramel flex items-center justify-center font-poppins text-lg font-bold text-cookie-brown dark:text-[#1A100B]">
                KB
              </span>
              <span className="font-poppins text-xl font-bold tracking-tight text-white dark:text-caramel">
                {BRAND_CONFIG.name}
              </span>
            </a>
            <p className="font-inter text-sm text-white/70 leading-relaxed mb-6">
              Premium homemade cookies baked fresh every day with premium butter, authentic chocolate, and zero added preservatives. Happiness in every bite.
            </p>
            {/* Socials */}
            <div className="flex gap-4">
              <a
                href={BRAND_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={BRAND_CONFIG.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.62 4.19 1.22 1.34 2.97 2.13 4.77 2.23v3.83c-1.39-.08-2.74-.53-3.89-1.32-.73-.5-1.34-1.15-1.78-1.92V14.5c.07 2.19-.66 4.37-2.07 6.06-1.75 2.05-4.48 3.13-7.14 2.87-2.91-.25-5.52-2.18-6.62-4.9-1.29-3.23-.62-7.11 1.72-9.62 1.83-1.92 4.49-2.73 7.09-2.22.01 1.42-.01 2.83-.01 4.24-1.3-.39-2.73-.13-3.82.68-1.04.78-1.57 2.14-1.39 3.44.18 1.45 1.15 2.74 2.52 3.25 1.46.54 3.19.16 4.22-1 1.01-1.12 1.25-2.77 1.12-4.22-.02-4.32-.01-8.64-.02-12.96z" />
                </svg>
              </a>
              <a
                href={BRAND_CONFIG.whatsappUrl("Halo Kuki Bite!")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors duration-300 cursor-pointer"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h4 className="font-poppins text-base font-bold text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 font-inter text-sm text-white/70">
              <li>
                <a href="#why-choose-us" className="hover:text-caramel hover:underline transition-colors duration-300">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#best-sellers" className="hover:text-caramel hover:underline transition-colors duration-300">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#special-offer" className="hover:text-caramel hover:underline transition-colors duration-300">
                  Special Offer
                </a>
              </li>
              <li>
                <a href="#how-to-order" className="hover:text-caramel hover:underline transition-colors duration-300">
                  How to Order
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-caramel hover:underline transition-colors duration-300">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Products Catalog */}
          <div>
            <h4 className="font-poppins text-base font-bold text-white mb-6">
              Our Cookies
            </h4>
            <ul className="space-y-3 font-inter text-sm text-white/70">
              <li>Chocolate Chip</li>
              <li>Double Chocolate</li>
              <li>Matcha Cookies</li>
              <li>Red Velvet</li>
              <li>Lotus Biscoff</li>
              <li>Oreo Cookies</li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 className="font-poppins text-base font-bold text-white mb-6">
              Contact & Hours
            </h4>
            <div className="space-y-4 font-inter text-sm text-white/70">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-caramel flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white text-xs uppercase tracking-wider mb-1">
                    Business Hours
                  </span>
                  {BRAND_CONFIG.businessHours}
                </div>
              </div>
              
              <div className="flex items-start gap-3 border-t border-white/10 dark:border-white/5 pt-4">
                <MapPin className="w-5 h-5 text-caramel flex-shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white text-xs uppercase tracking-wider mb-1">
                    Address
                  </span>
                  <p className="mb-2 leading-relaxed">{BRAND_CONFIG.address}</p>
                  <p className="text-xs text-white/50 mb-3">Plus Code: {BRAND_CONFIG.plusCode}</p>
                  
                  {/* View on Google Maps Button */}
                  <a
                    href={BRAND_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#D9A066] hover:bg-[#c99056] text-[#1A100B] px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    <Map className="w-3.5 h-3.5" />
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 dark:border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter text-xs text-white/50">
            &copy; {currentYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/40 text-xs font-inter">
            <span>Coordinates: {BRAND_CONFIG.coordinates}</span>
            <span>|</span>
            <span>Designed for cookie lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
