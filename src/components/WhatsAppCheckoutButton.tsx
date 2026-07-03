import React from "react";
import { MessageSquare } from "lucide-react";
import { useCart } from "../context/CartContext";
import { BRAND_CONFIG } from "../config";

export const WhatsAppCheckoutButton: React.FC = () => {
  const { cart, cartTotal, cartCount } = useCart();

  const formatPrice = (val: number) => {
    // Generates Rp6.000 (no space between Rp and digits)
    return "Rp" + val.toLocaleString("id-ID");
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Compile items text block
    const itemsText = cart
      .map((item) => {
        const itemTotal = item.product.price * item.quantity;
        return `🍪 ${item.product.name}\nQty: ${item.quantity} x ${formatPrice(item.product.price)} = ${formatPrice(itemTotal)}`;
      })
      .join("\n\n");

    // Construct the full formatted message
    const message = `Halo Kuki Bite 👋

Saya ingin memesan cookies berikut:

${itemsText}

------------------------
Total Item: ${cartCount} pcs
Total Harga: ${formatPrice(cartTotal)}

Mohon konfirmasi ketersediaannya.
Terima kasih.`;

    // Generate URL and open in new tab
    const url = BRAND_CONFIG.whatsappUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      onClick={handleCheckout}
      className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-4 px-6 rounded-full font-bold text-base transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
      disabled={cart.length === 0}
    >
      <MessageSquare className="w-5 h-5 fill-current" />
      Checkout via WhatsApp
    </button>
  );
};
