import { MOCK_CUSTOMERS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";

export default function AdminCustomersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Customer Directory ({MOCK_CUSTOMERS.length})
      </h1>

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
            {MOCK_CUSTOMERS.map((cust) => (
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
