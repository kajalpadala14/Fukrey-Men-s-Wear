"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    brand: "Fukrey Originals",
    category_id: MOCK_CATEGORIES[0].id,
    mrp: 1999,
    selling_price: 1299,
    description: "",
  });

  const toggleStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "active" ? "inactive" : "active" }
          : p
      )
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = MOCK_CATEGORIES.find((c) => c.id === form.category_id);
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name: form.name,
      slug: form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: form.description || "Premium men's fashion item.",
      category_id: form.category_id,
      category_name: cat?.name,
      category_slug: cat?.slug,
      brand: form.brand,
      mrp: Number(form.mrp),
      selling_price: Number(form.selling_price),
      is_featured: true,
      status: "active",
      rating: 4.5,
      review_count: 0,
      created_at: new Date().toISOString(),
      images: [
        {
          id: `img-${Date.now()}`,
          product_id: "",
          image_url: cat?.image_url || MOCK_PRODUCTS[0].images[0].image_url,
          display_order: 1,
          is_primary: true,
        },
      ],
      variants: [
        {
          id: `var-${Date.now()}`,
          product_id: "",
          sku: `FUK-${Date.now().toString().slice(-4)}-M`,
          size: "M",
          color: "Black",
          color_hex: "#111111",
          stock_quantity: 10,
          is_active: true,
        },
      ],
    };
    setProducts([newProd, ...products]);
    setShowAdd(false);
    setForm({
      name: "",
      brand: "Fukrey Originals",
      category_id: MOCK_CATEGORIES[0].id,
      mrp: 1999,
      selling_price: 1299,
      description: "",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
          Product Management ({products.length})
        </h1>
        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#be3144] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#a62839]"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2"
        >
          <input
            required
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <input
            required
            placeholder="Brand"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <select
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          >
            {MOCK_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              required
              placeholder="MRP"
              value={form.mrp}
              onChange={(e) => setForm({ ...form, mrp: Number(e.target.value) })}
              className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
            <input
              type="number"
              required
              placeholder="Selling Price"
              value={form.selling_price}
              onChange={(e) =>
                setForm({ ...form, selling_price: Number(e.target.value) })
              }
              className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
          <textarea
            placeholder="Product description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="sm:col-span-2 rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="sm:col-span-2 rounded-lg bg-[#111111] py-2.5 text-xs font-bold text-white uppercase"
          >
            Save Product
          </button>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-200 bg-[#F7F7F7] text-neutral-600 uppercase">
            <tr>
              <th className="p-3.5">Product</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">MRP</th>
              <th className="p-3.5">Selling Price</th>
              <th className="p-3.5">Variants</th>
              <th className="p-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-3.5 flex items-center gap-3">
                  <img
                    src={p.images[0]?.image_url}
                    alt={p.name}
                    className="h-10 w-8 rounded object-cover"
                  />
                  <div>
                    <p className="font-bold text-[#111111]">{p.name}</p>
                    <p className="text-[11px] text-neutral-500">{p.brand}</p>
                  </div>
                </td>
                <td className="p-3.5">{p.category_name}</td>
                <td className="p-3.5 text-neutral-500">{formatINR(p.mrp)}</td>
                <td className="p-3.5 font-bold text-[#111111]">
                  {formatINR(p.selling_price)}
                </td>
                <td className="p-3.5">{p.variants.length} SKUs</td>
                <td className="p-3.5">
                  <button
                    type="button"
                    onClick={() => toggleStatus(p.id)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                      p.status === "active"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-neutral-200 text-neutral-600"
                    }`}
                  >
                    {p.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
