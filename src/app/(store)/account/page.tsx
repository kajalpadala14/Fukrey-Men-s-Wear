"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  RotateCcw,
  ShoppingBag,
  User,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { formatINR } from "@/lib/utils";

type TabId = "profile" | "orders" | "wishlist" | "addresses" | "returns";

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") as TabId) || "orders";
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const {
    orders,
    wishlist,
    addresses,
    toggleWishlist,
    addToCart,
    showToast,
  } = useStore();

  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [phoneInput, setPhoneInput] = useState("9826112345");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [returnReason, setReturnReason] = useState("");
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState("");

  const handleOtpLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      showToast(`OTP sent to +91 ${phoneInput} (Demo: use 123456)`, "info");
      return;
    }
    if (otpInput.length === 6) {
      setIsLoggedIn(true);
      showToast("Signed in successfully!");
    } else {
      showToast("Enter 6-digit OTP", "error");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
            Fukrey Men&apos;s Wear
          </p>
          <h1 className="mt-1 text-2xl font-black text-[#111111]">
            SIGN IN / REGISTER
          </h1>
          <p className="mt-1 text-xs text-neutral-500">
            Access your orders, wishlist &amp; saved Bijapur delivery addresses.
          </p>

          <form onSubmit={handleOtpLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#111111]">
                Mobile Number
              </label>
              <input
                type="tel"
                maxLength={10}
                required
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm"
                placeholder="10-digit mobile number"
              />
            </div>

            {otpSent && (
              <div>
                <label className="mb-1 block text-xs font-bold text-[#111111]">
                  6-Digit OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-sm tracking-widest"
                  placeholder="123456"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#be3144] py-3 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#a62839]"
            >
              {otpSent ? "Verify & Sign In" : "Send Mobile OTP"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#111111] uppercase">
            MY ACCOUNT
          </h1>
          <p className="text-xs text-neutral-500">
            Welcome back, Aarav Verma (+91 {phoneInput})
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setIsLoggedIn(false);
            setOtpSent(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-3.5 py-2 text-xs font-bold text-[#111111] hover:bg-neutral-100"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col rounded-xl border border-neutral-200 bg-white p-2">
            {[
              { id: "orders" as const, label: "My Orders & Tracking", icon: Package },
              { id: "wishlist" as const, label: `Wishlist (${wishlist.length})`, icon: Heart },
              { id: "addresses" as const, label: "Saved Addresses", icon: MapPin },
              { id: "returns" as const, label: "Returns & Exchanges", icon: RotateCcw },
              { id: "profile" as const, label: "My Profile", icon: User },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-left text-xs font-bold transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#111111] text-white"
                      : "text-neutral-600 hover:bg-[#F7F7F7]"
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#be3144]" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div className="lg:col-span-9">
          {activeTab === "orders" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black tracking-wider text-[#111111] uppercase">
                Order History &amp; Tracking
              </h2>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-neutral-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                    <div>
                      <p className="text-sm font-bold text-[#111111]">
                        Order #{order.order_number}
                      </p>
                      <p className="text-xs text-neutral-500">
                        Placed on{" "}
                        {new Date(order.created_at).toLocaleDateString("en-IN")} •{" "}
                        {order.payment_method.toUpperCase()} ({order.payment_status})
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#be3144]/10 px-3 py-1 text-[11px] font-bold tracking-wider text-[#be3144] uppercase">
                        {order.order_status.replace("_", " ")}
                      </span>
                      <span className="text-sm font-black text-[#111111]">
                        {formatINR(order.total_amount)}
                      </span>
                    </div>
                  </div>

                  {/* Tracking Stepper */}
                  <div className="my-4 grid grid-cols-5 gap-2 text-center text-[10px] font-bold uppercase">
                    {["confirmed", "processing", "packed", "shipped", "delivered"].map(
                      (step) => {
                        const steps = [
                          "pending",
                          "confirmed",
                          "processing",
                          "packed",
                          "shipped",
                          "delivered",
                        ];
                        const currentIdx = steps.indexOf(order.order_status);
                        const stepIdx = steps.indexOf(step);
                        const active = currentIdx >= stepIdx;
                        return (
                          <div key={step} className="space-y-1">
                            <div
                              className={`h-1.5 rounded-full ${
                                active ? "bg-[#be3144]" : "bg-neutral-200"
                              }`}
                            />
                            <span
                              className={
                                active ? "text-[#111111]" : "text-neutral-400"
                              }
                            >
                              {step}
                            </span>
                          </div>
                        );
                      }
                    )}
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-neutral-700">
                          {item.product_name_snapshot} ({item.selected_size},{" "}
                          {item.selected_color}) × {item.quantity}
                        </span>
                        <span className="font-semibold text-[#111111]">
                          {formatINR(item.total_price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              <h2 className="mb-4 text-sm font-black tracking-wider text-[#111111] uppercase">
                My Wishlist ({wishlist.length})
              </h2>
              {wishlist.length === 0 ? (
                <div className="rounded-xl border border-dashed border-neutral-300 p-10 text-center">
                  <p className="text-sm font-semibold text-[#111111]">
                    Your wishlist is empty
                  </p>
                  <Link
                    href="/products"
                    className="mt-3 inline-block text-xs font-bold text-[#be3144] hover:underline"
                  >
                    Browse Products →
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlist.map((product) => {
                    const v =
                      product.variants.find((x) => x.stock_quantity > 0) ||
                      product.variants[0];
                    return (
                      <div
                        key={product.id}
                        className="rounded-xl border border-neutral-200 bg-white p-3"
                      >
                        <img
                          src={product.images[0]?.image_url}
                          alt={product.name}
                          className="h-48 w-full rounded-lg object-cover"
                        />
                        <p className="mt-2 text-sm font-bold text-[#111111] line-clamp-1">
                          {product.name}
                        </p>
                        <p className="text-xs font-bold text-[#be3144]">
                          {formatINR(product.selling_price)}
                        </p>
                        <div className="mt-3 flex gap-2">
                          {v && (
                            <button
                              type="button"
                              onClick={() => addToCart(product, v, 1)}
                              className="flex flex-1 items-center justify-center gap-1 rounded-md bg-[#111111] py-2 text-[11px] font-bold text-white uppercase hover:bg-[#be3144]"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              Move to Bag
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product)}
                            className="rounded-md border border-neutral-300 px-3 py-2 text-[11px] font-semibold text-neutral-600"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black tracking-wider text-[#111111] uppercase">
                Saved Delivery Addresses
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="rounded-xl border border-neutral-200 bg-white p-4"
                  >
                    <p className="text-sm font-bold text-[#111111]">
                      {addr.full_name}
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      {addr.address_line}, {addr.city}, {addr.state} -{" "}
                      {addr.pincode}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">
                      Phone: {addr.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "returns" && (
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-sm font-black tracking-wider text-[#111111] uppercase">
                Request Return or Size Exchange
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast("Return/Exchange request submitted! Our Bijapur team will contact you.");
                  setReturnReason("");
                }}
                className="space-y-4 max-w-lg"
              >
                <select
                  required
                  value={selectedOrderForReturn}
                  onChange={(e) => setSelectedOrderForReturn(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-xs"
                >
                  <option value="">Select Order</option>
                  {orders.map((o) => (
                    <option key={o.id} value={o.order_number}>
                      {o.order_number} ({formatINR(o.total_amount)})
                    </option>
                  ))}
                </select>
                <textarea
                  required
                  rows={3}
                  value={returnReason}
                  onChange={(e) => setReturnReason(e.target.value)}
                  placeholder="Reason for return or size exchange..."
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#be3144] px-6 py-2.5 text-xs font-bold text-white uppercase hover:bg-[#a62839]"
                >
                  Submit Request
                </button>
              </form>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="rounded-xl border border-neutral-200 bg-white p-6 max-w-lg space-y-4">
              <h2 className="text-sm font-black tracking-wider text-[#111111] uppercase">
                Profile Information
              </h2>
              <div>
                <label className="text-xs font-bold text-neutral-500">Full Name</label>
                <p className="text-sm font-semibold text-[#111111]">Aarav Verma</p>
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500">Mobile</label>
                <p className="text-sm font-semibold text-[#111111]">+91 {phoneInput}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500">City</label>
                <p className="text-sm font-semibold text-[#111111]">Bijapur, Chhattisgarh</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading account...</div>}>
      <AccountContent />
    </Suspense>
  );
}
