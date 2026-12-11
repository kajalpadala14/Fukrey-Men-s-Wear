"use client";

import React, { useState } from "react";
import { MOCK_CATEGORIES } from "@/lib/data/mock-store";
import type { Category } from "@/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);

  const toggleActive = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Category Management ({categories.length})
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={cat.image_url}
                alt={cat.name}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <div>
                <p className="text-sm font-bold text-[#111111]">{cat.name}</p>
                <p className="text-[11px] text-neutral-500">/{cat.slug}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleActive(cat.id)}
              className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                cat.is_active
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {cat.is_active ? "Active" : "Inactive"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
