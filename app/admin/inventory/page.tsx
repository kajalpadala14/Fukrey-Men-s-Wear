"use client";

import React, { useState } from "react";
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
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Variant-Wise Inventory Management
      </h1>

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
            {rows.map((row) => (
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
                    <input
                      type="number"
                      min={0}
                      value={row.stock_quantity}
                      onChange={(e) =>
                        updateStock(row.variant_id, Number(e.target.value))
                      }
                      className="w-20 rounded border border-neutral-300 px-2 py-1 text-xs font-bold"
                    />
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
