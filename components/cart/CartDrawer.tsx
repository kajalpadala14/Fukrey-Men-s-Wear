"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatINR } from "@/lib/utils";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    subtotal,
  } = useStore();

  const freeShippingThreshold = 999;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setIsCartOpen(false)}
          />

          <motion.aside
            data-lenis-prevent
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#be3144]" />
            <h2 className="text-base font-bold tracking-wide text-[#111111]">
              YOUR BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={() => setIsCartOpen(false)}
            className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-neutral-100 bg-[#F7F7F7] px-5 py-3">
          <p className="mb-1.5 text-xs font-medium text-[#333333]">
            {remainingForFree === 0 ? (
              <span className="font-semibold text-emerald-700">
                You unlocked FREE Express Delivery!
              </span>
            ) : (
              <span>
                Add <strong>{formatINR(remainingForFree)}</strong> more for FREE delivery
              </span>
            )}
          </p>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full bg-[#be3144] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-3 h-12 w-12 text-neutral-300" />
              <p className="text-sm font-semibold text-[#111111]">
                Your shopping bag is empty
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Explore our new arrivals and add your favorite fits.
              </p>
              <Link
                href="/products"
                onClick={() => setIsCartOpen(false)}
                className="mt-5 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#be3144]"
              >
                Explore Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.variant_id}
                  className="flex gap-3.5 rounded-lg border border-neutral-100 p-3"
                >
                  <img
                    src={item.product.image_url}
                    alt={item.product.name}
                    className="h-24 w-20 rounded-md object-cover bg-neutral-100"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-semibold text-[#111111] hover:text-[#be3144] line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          aria-label="Remove item"
                          onClick={() => removeFromCart(item.variant_id)}
                          className="text-neutral-400 hover:text-[#be3144]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500">
                        {item.product.brand} • Size {item.variant.size} •{" "}
                        {item.variant.color}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-md border border-neutral-200">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateCartQty(item.variant_id, item.quantity - 1)
                          }
                          className="p-1.5 text-neutral-600 hover:bg-neutral-100"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateCartQty(item.variant_id, item.quantity + 1)
                          }
                          className="p-1.5 text-neutral-600 hover:bg-neutral-100"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#111111]">
                        {formatINR(item.product.selling_price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-neutral-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-600">Subtotal</span>
              <span className="text-lg font-bold text-[#111111]">
                {formatINR(subtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-lg border border-[#111111] py-3 text-xs font-bold tracking-wider text-[#111111] uppercase hover:bg-neutral-100"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded-lg bg-[#be3144] py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#a62839]"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
