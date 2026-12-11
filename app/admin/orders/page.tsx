"use client";

import React, { useState } from "react";
import { MOCK_ORDERS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
  "return_requested",
  "returned",
  "refunded",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, order_status: status } : o))
    );
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_status: status }),
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Order Management ({orders.length})
      </h1>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-200 bg-[#F7F7F7] text-neutral-600 uppercase">
            <tr>
              <th className="p-3.5">Order #</th>
              <th className="p-3.5">Customer</th>
              <th className="p-3.5">Payment</th>
              <th className="p-3.5">Total</th>
              <th className="p-3.5">Order Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {orders.map((ord) => (
              <tr key={ord.id}>
                <td className="p-3.5 font-bold text-[#111111]">
                  {ord.order_number}
                </td>
                <td className="p-3.5">
                  <p className="font-semibold">
                    {ord.shipping_address_snapshot.full_name}
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {ord.shipping_address_snapshot.city} •{" "}
                    {ord.shipping_address_snapshot.phone}
                  </p>
                </td>
                <td className="p-3.5 uppercase">
                  {ord.payment_method} ({ord.payment_status})
                </td>
                <td className="p-3.5 font-bold text-[#111111]">
                  {formatINR(ord.total_amount)}
                </td>
                <td className="p-3.5">
                  <select
                    value={ord.order_status}
                    onChange={(e) =>
                      handleStatusChange(ord.id, e.target.value as OrderStatus)
                    }
                    className="rounded border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-bold uppercase"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
