"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, Search } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/data/mock-store";

interface InventoryRow {
  variant_id: string;
  productName: string;
  sku: string;
  size: string;
  color: string;
  stock_quantity: number;
}

export default function AdminInventoryPage() {
  const [rows, setRows] = useState<InventoryRow[]>(() =>
    MOCK_PRODUCTS.flatMap((p) =>
      p.variants.map((v) => ({
        variant_id: v.id,
        productName: p.name,
        sku: v.sku,
        size: v.size,
        color: v.color,
        stock_quantity: v.stock_quantity,
      }))
    )
  );
  const [search, setSearch] = useState("");
  const [lowStockOnly, setLowStockOnly] = useState(false);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesLow = !lowStockOnly || r.stock_quantity <= 5;
      const matchesSearch =
        !q ||
        r.productName.toLowerCase().includes(q) ||
        r.sku.toLowerCase().includes(q) ||
        r.color.toLowerCase().includes(q);
      return matchesLow && matchesSearch;
    });
  }, [rows, search, lowStockOnly]);

  const updateStock = async (variantId: string, newQty: number) => {
    const qty = Math.max(0, newQty);
    setRows((prev) =>
      prev.map((r) =>
        r.variant_id === variantId ? { ...r, stock_quantity: qty } : r
      )
    );
    await fetch(`/api/inventory/${variantId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock_quantity: qty }),
    }).catch(() => null);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Variant-Wise Inventory Management ({filteredRows.length})
      </h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by SKU, product name, or color..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-xs outline-none focus:border-[#111111]"
          />
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-[#111111]">
          <input
            type="checkbox"
            checked={lowStockOnly}
            onChange={(e) => setLowStockOnly(e.target.checked)}
            className="accent-[#be3144]"
          />
          Low Stock Only (&le; 5)
        </label>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-200 bg-[#F7F7F7] text-neutral-600 uppercase">
            <tr>
              <th className="p-3.5">SKU</th>
              <th className="p-3.5">Product</th>
              <th className="p-3.5">Size</th>
              <th className="p-3.5">Color</th>
              <th className="p-3.5">Available Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredRows.map((row) => (
              <tr key={row.variant_id}>
                <td className="p-3.5 font-mono text-[11px] font-semibold">
                  {row.sku}
                </td>
                <td className="p-3.5 font-bold text-[#111111]">
                  {row.productName}
                </td>
                <td className="p-3.5">{row.size}</td>
                <td className="p-3.5">{row.color}</td>
                <td className="p-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateStock(row.variant_id, row.stock_quantity - 1)
                      }
                      aria-label={`Decrease stock for ${row.sku}`}
                      className="rounded border border-neutral-300 p-1 text-neutral-600 hover:border-[#111111] hover:text-[#111111]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <input
                      type="number"
                      min={0}
                      value={row.stock_quantity}
                      onChange={(e) =>
                        updateStock(row.variant_id, Number(e.target.value))
                      }
                      className="w-16 rounded border border-neutral-300 px-2 py-1 text-center text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateStock(row.variant_id, row.stock_quantity + 1)
                      }
                      aria-label={`Increase stock for ${row.sku}`}
                      className="rounded border border-neutral-300 p-1 text-neutral-600 hover:border-[#111111] hover:text-[#111111]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    {row.stock_quantity <= 5 && (
                      <span className="rounded bg-[#be3144]/10 px-2 py-0.5 text-[10px] font-bold text-[#be3144]">
                        Low Stock
                      </span>
                    )}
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
