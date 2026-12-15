"use client";

import React, { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    brand: "Fukrey Originals",
    category_id: MOCK_CATEGORIES[0].id,
    mrp: 1999,
    selling_price: 1299,
    description: "",
    image_url: "",
  });

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        categoryFilter === "all" || p.category_id === categoryFilter;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.category_name ?? "").toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [products, search, categoryFilter]);

  const resetForm = () => {
    setForm({
      name: "",
      brand: "Fukrey Originals",
      category_id: MOCK_CATEGORIES[0].id,
      mrp: 1999,
      selling_price: 1299,
      description: "",
      image_url: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      brand: p.brand,
      category_id: p.category_id,
      mrp: p.mrp,
      selling_price: p.selling_price,
      description: p.description,
      image_url: p.images[0]?.image_url ?? "",
    });
    setShowForm(true);
  };

  const toggleStatus = async (id: string) => {
    const target = products.find((p) => p.id === id);
    const nextStatus = target?.status === "active" ? "inactive" : "active";
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: nextStatus } : p))
    );
    await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    }).catch(() => null);
  };

  const handleDelete = async (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    await fetch(`/api/products/${id}`, { method: "DELETE" }).catch(() => null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cat = MOCK_CATEGORIES.find((c) => c.id === form.category_id);

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: form.name,
                brand: form.brand,
                category_id: form.category_id,
                category_name: cat?.name,
                category_slug: cat?.slug,
                mrp: Number(form.mrp),
                selling_price: Number(form.selling_price),
                description: form.description,
                images: form.image_url
                  ? [{ ...p.images[0], image_url: form.image_url }]
                  : p.images,
              }
            : p
        )
      );
      await fetch(`/api/products/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          brand: form.brand,
          category_id: form.category_id,
          mrp: Number(form.mrp),
          selling_price: Number(form.selling_price),
          description: form.description,
        }),
      }).catch(() => null);
      resetForm();
      return;
    }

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
          image_url:
            form.image_url ||
            cat?.image_url ||
            MOCK_PRODUCTS[0].images[0].image_url,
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
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newProd.name,
        slug: newProd.slug,
        description: newProd.description,
        category_id: newProd.category_id,
        brand: newProd.brand,
        mrp: newProd.mrp,
        selling_price: newProd.selling_price,
      }),
    }).catch(() => null);
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
          Product Management ({filteredProducts.length})
        </h1>
        <button
          type="button"
          onClick={() => {
            if (showForm) resetForm();
            else setShowForm(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#be3144] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#a62839]"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Add Product"}
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search products by name, brand, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-xs outline-none focus:border-[#111111]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#111111]"
        >
          <option value="all">All Categories</option>
          {MOCK_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 rounded-xl border border-neutral-200 bg-white p-5 sm:grid-cols-2"
        >
          <h2 className="sm:col-span-2 text-xs font-black tracking-wider text-[#111111] uppercase">
            {editingId ? "Edit Product" : "New Product"}
          </h2>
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
              min={1}
              placeholder="MRP"
              value={form.mrp}
              onChange={(e) => setForm({ ...form, mrp: Number(e.target.value) })}
              className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
            <input
              type="number"
              required
              min={1}
              placeholder="Selling Price"
              value={form.selling_price}
              onChange={(e) =>
                setForm({ ...form, selling_price: Number(e.target.value) })
              }
              className="rounded-lg border border-neutral-300 px-3 py-2 text-xs"
            />
          </div>
          <input
            type="url"
            placeholder="Image URL (optional)"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            className="sm:col-span-2 rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <textarea
            placeholder="Product description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="sm:col-span-2 rounded-lg border border-neutral-300 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="sm:col-span-2 rounded-lg bg-[#111111] py-2.5 text-xs font-bold text-white uppercase hover:bg-neutral-800"
          >
            {editingId ? "Update Product" : "Save Product"}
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
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredProducts.map((p) => (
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
                <td className="p-3.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      aria-label={`Edit ${p.name}`}
                      className="rounded border border-neutral-200 p-1.5 text-neutral-600 hover:border-[#111111] hover:text-[#111111]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="rounded border border-neutral-200 p-1.5 text-neutral-600 hover:border-red-300 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
