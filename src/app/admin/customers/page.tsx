"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { MOCK_CUSTOMERS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");

  const customers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return MOCK_CUSTOMERS;
    return MOCK_CUSTOMERS.filter(
      (c) =>
        c.full_name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
          Customer Directory ({customers.length})
        </h1>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Search by name, email, phone, or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-xs outline-none focus:border-[#111111]"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-neutral-200 bg-[#F7F7F7] text-neutral-600 uppercase">
            <tr>
              <th className="p-3.5">Customer</th>
              <th className="p-3.5">Phone</th>
              <th className="p-3.5">City</th>
              <th className="p-3.5">Orders</th>
              <th className="p-3.5 text-right">Total Spent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {customers.map((cust) => (
              <tr key={cust.id}>
                <td className="p-3.5">
                  <p className="font-bold text-[#111111]">{cust.full_name}</p>
                  <p className="text-[11px] text-neutral-500">{cust.email}</p>
                </td>
                <td className="p-3.5">{cust.phone}</td>
                <td className="p-3.5">{cust.city}</td>
                <td className="p-3.5 font-semibold">{cust.orders_count}</td>
                <td className="p-3.5 text-right font-bold text-[#111111]">
                  {formatINR(cust.total_spent)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
