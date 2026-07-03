import React, { createContext, useContext, useEffect, useState } from "react";
import { type Product } from "../data/products";

export interface CartItemType {
  product: Product;
  quantity: number;
}

export interface FlyingCookieType {
  id: number;
  product: Product;
  startRect: DOMRect;
}

export interface ToastType {
  id: number;
  message: string;
}

interface CartContextType {
  cart: CartItemType[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, amount: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  // Animation and toast coordination
  flyingCookies: FlyingCookieType[];
  triggerFlyAnimation: (product: Product, startRect: DOMRect) => void;
  removeFlyingCookie: (id: number) => void;
  toasts: ToastType[];
  addToast: (message: string) => void;
  removeToast: (id: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItemType[]>(() => {
    const saved = localStorage.getItem("kuki-cart");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse cart data", e);
        return [];
      }
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingCookies, setFlyingCookies] = useState<FlyingCookieType[]>([]);
  const [toasts, setToasts] = useState<ToastType[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("kuki-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Drawer should NOT open automatically anymore per user requirements.
  };

  const updateQuantity = (productId: string, amount: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + amount;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Fly animation triggers
  const triggerFlyAnimation = (product: Product, startRect: DOMRect) => {
    const newFly = {
      id: Date.now() + Math.random(), // Unique ID
      product,
      startRect,
    };
    setFlyingCookies((prev) => [...prev, newFly]);
  };

  const removeFlyingCookie = (id: number) => {
    setFlyingCookies((prev) => prev.filter((cookie) => cookie.id !== id));
  };

  // Toast triggers
  const addToast = (message: string) => {
    const newToast = {
      id: Date.now() + Math.random(),
      message,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
        flyingCookies,
        triggerFlyAnimation,
        removeFlyingCookie,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
