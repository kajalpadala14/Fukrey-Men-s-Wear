"use client";

import React, { useState } from "react";
import { MOCK_COUPONS } from "@/lib/data/mock-store";
import type { Coupon } from "@/types";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(MOCK_COUPONS);

  const toggleCoupon = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Coupon Management
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-5"
          >
            <div>
              <p className="text-base font-black tracking-wider text-[#be3144]">
                {c.coupon_code}
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                {c.discount_type === "percentage"
                  ? `${c.discount_value}% OFF`
                  : `₹${c.discount_value} OFF`}{" "}
                • Min Order: ₹{c.minimum_order_value}
              </p>
              <p className="mt-1 text-[11px] text-neutral-400">
                Used {c.used_count} times
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleCoupon(c.id)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                c.is_active
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {c.is_active ? "Active" : "Disabled"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
