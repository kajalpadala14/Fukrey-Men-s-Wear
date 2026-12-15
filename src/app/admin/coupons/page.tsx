"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { MOCK_COUPONS } from "@/lib/data/mock-store";
import type { Coupon } from "@/types";

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(MOCK_COUPONS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    coupon_code: "",
    discount_type: "percentage" as "percentage" | "fixed",
    discount_value: 15,
    minimum_order_value: 999,
  });

  const toggleCoupon = (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const code = form.coupon_code.trim().toUpperCase();
    if (!code) return;
    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const newCoupon: Coupon = {
      id: `coup-${Date.now()}`,
      coupon_code: code,
      discount_type: form.discount_type,
      discount_value: Number(form.discount_value),
      minimum_order_value: Number(form.minimum_order_value),
      start_date: now.toISOString(),
      expiry_date: nextMonth.toISOString(),
      used_count: 0,
      is_active: true,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
    setForm({
      coupon_code: "",
      discount_type: "percentage",
      discount_value: 15,
      minimum_order_value: 999,
    });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
          Coupon Management ({coupons.length})
        </h1>
        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#be3144] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#a62839]"
        >
          {showAdd ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showAdd ? "Cancel" : "Add Coupon"}
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-3 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-5"
        >
          <input
            required
            placeholder="Code (e.g. FUKREY20)"
            value={form.coupon_code}
            onChange={(e) => setForm({ ...form, coupon_code: e.target.value })}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs uppercase"
          />
          <select
            value={form.discount_type}
            onChange={(e) =>
              setForm({
                ...form,
                discount_type: e.target.value as "percentage" | "fixed",
              })
            }
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed (₹)</option>
          </select>
          <input
            type="number"
            required
            min={1}
            placeholder="Value"
            value={form.discount_value}
            onChange={(e) =>
              setForm({ ...form, discount_value: Number(e.target.value) })
            }
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <input
            type="number"
            required
            min={0}
            placeholder="Min Order (₹)"
            value={form.minimum_order_value}
            onChange={(e) =>
              setForm({ ...form, minimum_order_value: Number(e.target.value) })
            }
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-neutral-800"
          >
            Create
          </button>
        </form>
      )}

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
            <div className="flex items-center gap-2">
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
              <button
                type="button"
                onClick={() => deleteCoupon(c.id)}
                aria-label={`Delete ${c.coupon_code}`}
                className="rounded border border-neutral-200 p-1.5 text-neutral-500 hover:border-red-300 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
