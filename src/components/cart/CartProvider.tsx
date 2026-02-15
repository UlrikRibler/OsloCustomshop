"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Cart, CartItem } from "@/types";
import {
  getCart,
  addToCart as addToCartLib,
  removeFromCart as removeFromCartLib,
  updateCartItemQuantity as updateQuantityLib,
  clearCart as clearCartLib,
} from "@/lib/shopify";

interface CartContextType {
  cart: Cart;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({
    id: "",
    items: [],
    subtotal: 0,
    total: 0,
    itemCount: 0,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      setCart(getCart());
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const addToCart = (item: CartItem) => {
    const updatedCart = addToCartLib(item);
    setCart(updatedCart);
    setIsOpen(true);
  };

  const removeFromCart = (variantId: string) => {
    const updatedCart = removeFromCartLib(variantId);
    setCart(updatedCart);
  };

  const updateQuantity = (variantId: string, quantity: number) => {
    const updatedCart = updateQuantityLib(variantId, quantity);
    setCart(updatedCart);
  };

  const clearCart = () => {
    clearCartLib();
    setCart({
      id: "",
      items: [],
      subtotal: 0,
      total: 0,
      itemCount: 0,
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
