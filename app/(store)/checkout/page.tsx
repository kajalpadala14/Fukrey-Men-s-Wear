"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatINR } from "@/lib/utils";
import type { Order, PaymentMethod } from "@/types";
import { ShinyButton } from "@/components/animations/ReactBits";

export default function CheckoutPage() {
  const {
    cart,
    subtotal,
    appliedCoupon,
    addresses,
    addAddress,
    addOrder,
    clearCart,
    showToast,
  } = useStore();

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses[0]?.id || ""
  );
  const [showNewAddress, setShowNewAddress] = useState(addresses.length === 0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [newAddr, setNewAddr] = useState({
    full_name: "",
    phone: "",
    address_line: "",
    city: "Bijapur",
    state: "Chhattisgarh",
    pincode: "494444",
    landmark: "",
  });

  const discount = appliedCoupon?.discount ?? 0;
  const shipping = subtotal - discount >= 999 || subtotal === 0 ? 0 : 79;
  const totalAmount = Math.max(0, subtotal - discount + shipping);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.full_name || !/^[6-9]\d{9}$/.test(newAddr.phone)) {
      showToast("Enter valid full name and 10-digit Indian mobile number", "error");
      return;
    }
    addAddress(newAddr);
    setShowNewAddress(false);
  };

  const handlePlaceOrder = async () => {
    const activeAddress =
      addresses.find((a) => a.id === selectedAddressId) || addresses[0];

    if (!activeAddress) {
      showToast("Please add a delivery address", "error");
      return;
    }

    if (cart.length === 0) {
      showToast("Your bag is empty", "error");
      return;
    }

    setPlacingOrder(true);
    try {
      // 1. Server-side validation & order creation
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((c) => ({
            product_id: c.product_id,
            variant_id: c.variant_id,
            quantity: c.quantity,
          })),
          shipping_address: activeAddress,
          payment_method: paymentMethod,
          coupon_code: appliedCoupon?.code,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        showToast(orderData.error || "Order validation failed", "error");
        setPlacingOrder(false);
        return;
      }

      const createdOrder: Order = orderData.order;

      // 2. If online payment, create & verify Razorpay order
      if (paymentMethod !== "cod") {
        const rpRes = await fetch("/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: createdOrder.total_amount,
            orderNumber: createdOrder.order_number,
          }),
        });
        const rpData = await rpRes.json();

        const verifyRes = await fetch("/api/payments/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: rpData.razorpayOrderId,
            razorpay_payment_id: `pay_${Date.now()}`,
            razorpay_signature: "verified_signature",
            mode: rpData.mode,
          }),
        });
        const verifyData = await verifyRes.json();
        if (verifyData.verified) {
          createdOrder.payment_status = "paid";
          createdOrder.order_status = "confirmed";
        }
      }

      addOrder(createdOrder);
      clearCart();
      setConfirmedOrder(createdOrder);
      showToast("Order placed successfully!");
    } catch {
      showToast("Something went wrong while placing order", "error");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
          <p className="mt-4 text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
            Thank You For Shopping With Us
          </p>
          <h1 className="mt-1 text-2xl font-black text-[#111111]">
            ORDER CONFIRMED!
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Order Number:{" "}
            <strong className="text-[#111111]">
              {confirmedOrder.order_number}
            </strong>
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Payment:{" "}
            <span className="uppercase font-semibold">
              {confirmedOrder.payment_method} ({confirmedOrder.payment_status})
            </span>{" "}
            • Total: <strong>{formatINR(confirmedOrder.total_amount)}</strong>
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/account?tab=orders"
              className="rounded-lg bg-[#111111] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#be3144]"
            >
              Track Order
            </Link>
            <Link
              href="/products"
              className="rounded-lg border border-neutral-300 px-6 py-3 text-xs font-bold tracking-wider text-[#111111] uppercase hover:bg-neutral-100"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-black tracking-tight text-[#111111] uppercase">
        SECURE CHECKOUT
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {/* Delivery Address */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-black tracking-wider text-[#111111] uppercase">
                <MapPin className="h-4 w-4 text-[#be3144]" />
                1. Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddress(!showNewAddress)}
                className="text-xs font-bold text-[#be3144] hover:underline"
              >
                {showNewAddress ? "Cancel" : "+ Add New Address"}
              </button>
            </div>

            {!showNewAddress && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`cursor-pointer rounded-lg border p-4 transition-colors ${
                      selectedAddressId === addr.id
                        ? "border-[#be3144] bg-[#be3144]/5"
                        : "border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111111]">
                        {addr.full_name}
                      </span>
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="accent-[#be3144]"
                      />
                    </div>
                    <p className="mt-1 text-xs text-neutral-600">
                      {addr.address_line}, {addr.city}, {addr.state} -{" "}
                      {addr.pincode}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">
                      Mobile: {addr.phone}
                    </p>
                  </label>
                ))}
              </div>
            )}

            {showNewAddress && (
              <form
                onSubmit={handleSaveAddress}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                <input
                  required
                  placeholder="Full Name"
                  value={newAddr.full_name}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, full_name: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="10-Digit Mobile Number"
                  value={newAddr.phone}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, phone: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="House No, Street, Area"
                  value={newAddr.address_line}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, address_line: e.target.value })
                  }
                  className="sm:col-span-2 rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="City"
                  value={newAddr.city}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, city: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="State"
                  value={newAddr.state}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, state: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  required
                  placeholder="6-Digit PIN Code"
                  value={newAddr.pincode}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, pincode: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  placeholder="Landmark (Optional)"
                  value={newAddr.landmark}
                  onChange={(e) =>
                    setNewAddr({ ...newAddr, landmark: e.target.value })
                  }
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 rounded-lg bg-[#111111] py-2.5 text-xs font-bold text-white uppercase hover:bg-[#be3144]"
                >
                  Save Address
                </button>
              </form>
            )}
          </div>

          {/* Payment Method */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-black tracking-wider text-[#111111] uppercase">
              <ShieldCheck className="h-4 w-4 text-[#be3144]" />
              2. Payment Method
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  id: "upi" as const,
                  label: "UPI (GPay, PhonePe, Paytm)",
                  sub: "Instant verification via Razorpay",
                  icon: Smartphone,
                },
                {
                  id: "card" as const,
                  label: "Credit / Debit Card",
                  sub: "Visa, Mastercard, RuPay",
                  icon: CreditCard,
                },
                {
                  id: "netbanking" as const,
                  label: "Net Banking",
                  sub: "All major Indian banks",
                  icon: ShieldCheck,
                },
                {
                  id: "cod" as const,
                  label: "Cash on Delivery (COD)",
                  sub: "Pay in cash or UPI at doorstep",
                  icon: Truck,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
                      paymentMethod === opt.id
                        ? "border-[#be3144] bg-[#be3144]/5"
                        : "border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="mt-1 accent-[#be3144]"
                    />
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-bold text-[#111111]">
                        <Icon className="h-3.5 w-3.5 text-[#be3144]" />
                        {opt.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-neutral-500">
                        {opt.sub}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-neutral-200 bg-[#F7F7F7] p-6 space-y-4">
            <h2 className="text-xs font-black tracking-wider text-[#111111] uppercase">
              ORDER SUMMARY ({cart.length} ITEMS)
            </h2>
            <div className="max-h-52 space-y-2.5 overflow-y-auto border-b border-neutral-200 pb-3">
              {cart.map((item) => (
                <div
                  key={item.variant_id}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-neutral-700 line-clamp-1 pr-2">
                    {item.product.name} ({item.variant.size}) × {item.quantity}
                  </span>
                  <span className="font-bold text-[#111111] shrink-0">
                    {formatINR(item.product.selling_price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm border-b border-neutral-200 pb-3">
              <div className="flex justify-between">
                <span className="text-neutral-600">Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Discount</span>
                <span className="text-emerald-700">-{formatINR(discount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Delivery</span>
                <span>{shipping === 0 ? "FREE" : formatINR(shipping)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-black text-[#111111]">
              <span>Payable</span>
              <span>{formatINR(totalAmount)}</span>
            </div>

            <ShinyButton
              type="button"
              disabled={placingOrder || cart.length === 0}
              onClick={handlePlaceOrder}
              className="w-full"
            >
              {placingOrder
                ? "PROCESSING..."
                : paymentMethod === "cod"
                  ? "PLACE COD ORDER"
                  : `PAY ${formatINR(totalAmount)}`}
            </ShinyButton>
          </div>
        </div>
      </div>
    </div>
  );
}
