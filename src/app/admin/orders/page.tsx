"use client";

import { useMemo, useState } from "react";
import { Eye, Search, X } from "lucide-react";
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
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchesStatus =
        statusFilter === "all" || o.order_status === statusFilter;
      const matchesSearch =
        !q ||
        o.order_number.toLowerCase().includes(q) ||
        o.shipping_address_snapshot.full_name.toLowerCase().includes(q) ||
        o.shipping_address_snapshot.phone.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, order_status: status } : o))
    );
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, order_status: status });
    }
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_status: status }),
    }).catch(() => null);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Order Management ({filteredOrders.length})
      </h1>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by order #, customer name, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-xs outline-none focus:border-[#111111]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold uppercase outline-none focus:border-[#111111]"
        >
          <option value="all">All Statuses</option>
          {ORDER_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-200 bg-[#F7F7F7] text-neutral-600 uppercase">
            <tr>
              <th className="p-3.5">Order #</th>
              <th className="p-3.5">Customer</th>
              <th className="p-3.5">Payment</th>
              <th className="p-3.5">Total</th>
              <th className="p-3.5">Order Status</th>
              <th className="p-3.5 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredOrders.map((ord) => (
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
                <td className="p-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(ord)}
                    className="inline-flex items-center gap-1 rounded border border-neutral-200 px-2.5 py-1 text-[11px] font-bold text-[#111111] hover:border-[#111111]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <p className="text-xs font-bold text-[#be3144] uppercase">
                  Order Details
                </p>
                <h2 className="text-lg font-black text-[#111111]">
                  {selectedOrder.order_number}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="rounded-lg bg-[#F7F7F7] p-3">
                <p className="font-bold text-[#111111] uppercase">
                  Shipping Address
                </p>
                <p className="mt-1 font-semibold">
                  {selectedOrder.shipping_address_snapshot.full_name} (
                  {selectedOrder.shipping_address_snapshot.phone})
                </p>
                <p className="text-neutral-600">
                  {selectedOrder.shipping_address_snapshot.address_line},{" "}
                  {selectedOrder.shipping_address_snapshot.city},{" "}
                  {selectedOrder.shipping_address_snapshot.state} -{" "}
                  {selectedOrder.shipping_address_snapshot.pincode}
                </p>
              </div>

              <div>
                <p className="mb-2 font-bold text-[#111111] uppercase">
                  Items ({selectedOrder.items.length})
                </p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-lg border border-neutral-100 p-2.5"
                    >
                      <div>
                        <p className="font-bold text-[#111111]">
                          {item.product_name_snapshot}
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          {item.sku_snapshot} • Size {item.selected_size} •{" "}
                          {item.selected_color} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-[#111111]">
                        {formatINR(item.total_price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-neutral-100 pt-3 font-bold">
                <span>Total ({selectedOrder.payment_method.toUpperCase()})</span>
                <span className="text-base text-[#111111]">
                  {formatINR(selectedOrder.total_amount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
