import React from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import { type CartItemType, useCart } from "../context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const formatPrice = (val: number) => {
    return "Rp " + val.toLocaleString("id-ID");
  };

  return (
    <div className="flex items-center gap-4 py-4 border-b border-cookie-brown/5 dark:border-caramel/5 last:border-b-0">
      {/* Thumbnail image */}
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-cookie-brown/5 dark:bg-caramel/5 border border-cookie-brown/5 dark:border-caramel/5 flex-shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Info details */}
      <div className="flex-grow text-left">
        <h4 className="font-poppins text-sm font-bold text-cookie-brown dark:text-caramel mb-0.5">
          {product.name}
        </h4>
        <p className="font-inter text-xs text-cookie-text/50 dark:text-warm-bg/50 mb-2">
          {formatPrice(product.price)} / pcs
        </p>

        {/* Quantity control actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => updateQuantity(product.id, -1)}
            className="w-6 h-6 rounded-full bg-cookie-brown/5 dark:bg-caramel/5 hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          
          <span className="font-poppins text-sm font-bold text-cookie-brown dark:text-caramel w-6 text-center">
            {quantity}
          </span>

          <button
            onClick={() => updateQuantity(product.id, 1)}
            className="w-6 h-6 rounded-full bg-cookie-brown/5 dark:bg-caramel/5 hover:bg-cookie-brown/10 dark:hover:bg-caramel/10 text-cookie-brown dark:text-caramel flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Price Subtotal & Remove Button */}
      <div className="flex flex-col items-end gap-3 justify-between h-16">
        <button
          onClick={() => removeFromCart(product.id)}
          className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
          aria-label="Remove item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <span className="font-poppins text-sm font-bold text-cookie-brown dark:text-caramel">
          {formatPrice(product.price * quantity)}
        </span>
      </div>
    </div>
  );
};
