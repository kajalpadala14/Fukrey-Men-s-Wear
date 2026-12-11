"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatINR } from "@/lib/utils";
import { ShinyButton } from "@/components/animations/ReactBits";

export default function CartPage() {
  const {
    cart,
    subtotal,
    appliedCoupon,
    setAppliedCoupon,
    updateCartQty,
    removeFromCart,
    showToast,
  } = useStore();
  const [couponInput, setCouponInput] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  const discount = appliedCoupon?.discount ?? 0;
  const shipping = subtotal - discount >= 999 || subtotal === 0 ? 0 : 79;
  const totalPayable = Math.max(0, subtotal - discount + shipping);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput.trim(), subtotal }),
      });
      const data = await res.json();
      if (data.valid) {
        setAppliedCoupon({
          code: couponInput.trim().toUpperCase(),
          discount: data.discount,
        });
        showToast(data.message, "success");
      } else {
        showToast(data.message || "Invalid coupon", "error");
      }
    } catch {
      showToast("Failed to validate coupon", "error");
    } finally {
      setCouponLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
        <ShoppingBag className="mb-4 h-16 w-16 text-neutral-300" />
        <h1 className="text-2xl font-black text-[#111111]">YOUR BAG IS EMPTY</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Add shirts, denim, or footwear from our collection to get started.
        </p>
        <Link href="/products" className="mt-6">
          <ShinyButton>SHOP NOW</ShinyButton>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-black tracking-tight text-[#111111] uppercase">
        SHOPPING BAG ({cart.reduce((s, i) => s + i.quantity, 0)} ITEMS)
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.variant_id}
              className="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4"
            >
              <img
                src={item.product.image_url}
                alt={item.product.name}
                className="h-28 w-24 rounded-lg object-cover bg-[#F7F7F7]"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                      {item.product.brand}
                    </p>
                    <Link
                      href={`/products/${item.product.slug}`}
                      className="text-base font-bold text-[#111111] hover:text-[#be3144]"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-xs text-neutral-500">
                      Size: <strong>{item.variant.size}</strong> • Color:{" "}
                      <strong>{item.variant.color}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove item"
                    onClick={() => removeFromCart(item.variant_id)}
                    className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-[#be3144]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-neutral-200">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(item.variant_id, item.quantity - 1)
                      }
                      className="p-2 text-neutral-600 hover:bg-neutral-100"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-[#111111]">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(item.variant_id, item.quantity + 1)
                      }
                      className="p-2 text-neutral-600 hover:bg-neutral-100"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-black text-[#111111]">
                      {formatINR(item.product.selling_price * item.quantity)}
                    </p>
                    {item.product.mrp > item.product.selling_price && (
                      <p className="text-xs text-neutral-400 line-through">
                        {formatINR(item.product.mrp * item.quantity)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-[#111111] uppercase">
              <Tag className="h-4 w-4 text-[#be3144]" />
              Apply Coupon
            </h2>
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Try FUKREY10 or BIJAPUR200"
                className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-xs uppercase focus:border-[#111111] focus:outline-none"
              />
              <button
                type="submit"
                disabled={couponLoading}
                className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#be3144]"
              >
                Apply
              </button>
            </form>
            {appliedCoupon && (
              <div className="mt-2.5 flex items-center justify-between rounded bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                <span>
                  Applied <strong>{appliedCoupon.code}</strong> (-{formatINR(appliedCoupon.discount)})
                </span>
                <button
                  type="button"
                  onClick={() => setAppliedCoupon(null)}
                  className="font-bold text-[#be3144]"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#F7F7F7] p-5 space-y-3">
            <h2 className="text-xs font-black tracking-wider text-[#111111] uppercase">
              PRICE DETAILS
            </h2>
            <div className="space-y-2 border-b border-neutral-200 pb-3 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-600">Subtotal</span>
                <span className="font-semibold text-[#111111]">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Coupon Discount</span>
                <span className="font-semibold text-emerald-700">
                  -{formatINR(discount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Delivery Charges</span>
                <span className="font-semibold text-[#111111]">
                  {shipping === 0 ? (
                    <span className="text-emerald-700">FREE</span>
                  ) : (
                    formatINR(shipping)
                  )}
                </span>
              </div>
            </div>

            <div className="flex justify-between text-base font-black text-[#111111]">
              <span>Total Amount</span>
              <span>{formatINR(totalPayable)}</span>
            </div>

            <Link href="/checkout" className="block pt-2">
              <ShinyButton className="w-full">
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="h-4 w-4" />
              </ShinyButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
