"use client";

import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { cart, isOpen, setIsOpen, removeFromCart, updateQuantity } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[var(--background)] border-l border-[var(--background-secondary)] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[var(--background-secondary)]">
              <h2 className="text-xl font-[family-name:var(--font-playfair)]">
                Your Cart ({cart.itemCount})
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:text-[var(--accent)] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-[var(--foreground-muted)] mb-4" />
                  <p className="text-[var(--foreground-muted)]">
                    Your cart is empty
                  </p>
                  <Button
                    onClick={() => setIsOpen(false)}
                    className="mt-6"
                    href="/grills"
                  >
                    Browse Grills
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.variantId}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex gap-4 bg-[var(--background-secondary)] p-4 rounded-lg"
                    >
                      {/* Image placeholder */}
                      <div className="w-20 h-20 bg-[var(--background)] rounded flex items-center justify-center flex-shrink-0">
                        <ShoppingBag className="w-8 h-8 text-[var(--foreground-muted)]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{item.title}</h3>
                        <p className="text-sm text-[var(--foreground-muted)]">
                          {item.variantTitle}
                        </p>
                        <p className="text-[var(--accent)] font-medium mt-1">
                          {formatPrice(item.price)}
                        </p>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity - 1)
                            }
                            className="p-1 hover:text-[var(--accent)] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity + 1)
                            }
                            className="p-1 hover:text-[var(--accent)] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.variantId)}
                        className="p-2 text-[var(--foreground-muted)] hover:text-red-500 transition-colors self-start"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="border-t border-[var(--background-secondary)] p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[var(--foreground-muted)]">Subtotal</span>
                  <span className="text-xl font-medium">
                    {formatPrice(cart.subtotal)}
                  </span>
                </div>
                <p className="text-sm text-[var(--foreground-muted)]">
                  Shipping and taxes calculated at checkout
                </p>
                <Button className="w-full" size="lg">
                  Checkout
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
