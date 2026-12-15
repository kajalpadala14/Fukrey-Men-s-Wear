"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { MOCK_CATEGORIES } from "@/lib/data/mock-store";
import type { Category } from "@/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const toggleActive = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_active: !c.is_active } : c))
    );
  };

  const handleDelete = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const slug = trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newCat: Category = {
      id: `cat-${Date.now()}`,
      name: trimmed,
      slug,
      image_url:
        imageUrl.trim() ||
        MOCK_CATEGORIES[0]?.image_url ||
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
      display_order: categories.length + 1,
      is_active: true,
    };

    setCategories((prev) => [...prev, newCat]);
    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newCat.name,
        slug: newCat.slug,
        image_url: newCat.image_url,
        display_order: newCat.display_order,
        is_active: true,
      }),
    }).catch(() => null);

    setName("");
    setImageUrl("");
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
          Category Management ({categories.length})
        </h1>
        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#be3144] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#a62839]"
        >
          {showAdd ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showAdd ? "Cancel" : "Add Category"}
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-3 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-3"
        >
          <input
            required
            placeholder="Category Name (e.g. Ethnic Wear)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <input
            type="url"
            placeholder="Image URL (optional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#111111] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-neutral-800"
          >
            Save Category
          </button>
        </form>
      )}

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
            <div className="flex items-center gap-2">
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
              <button
                type="button"
                onClick={() => handleDelete(cat.id)}
                aria-label={`Delete ${cat.name}`}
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
