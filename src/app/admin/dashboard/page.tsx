import {
  AlertTriangle,
  IndianRupee,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import { getOrders, getProducts } from "@/services/catalog";
import { MOCK_CUSTOMERS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";
import { AnimatedCounter } from "@/components/animations/ReactBits";

export default async function AdminDashboardPage() {
  const [products, orders] = await Promise.all([getProducts(), getOrders()]);

  const totalRevenue = orders.reduce((s, o) => s + o.total_amount, 0);
  const pendingOrders = orders.filter((o) =>
    ["pending", "confirmed", "processing"].includes(o.order_status)
  ).length;
  const lowStockVariants = products.flatMap((p) =>
    p.variants
      .filter((v) => v.stock_quantity <= 5)
      .map((v) => ({ productName: p.name, ...v }))
  );

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Dashboard Overview
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase">
              Total Revenue
            </span>
            <IndianRupee className="h-4 w-4 text-[#be3144]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            <AnimatedCounter value={totalRevenue} prefix="₹" />
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase">
              Total Orders ({pendingOrders} Pending)
            </span>
            <ShoppingCart className="h-4 w-4 text-[#be3144]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            <AnimatedCounter value={orders.length} />
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase">
              Active Products
            </span>
            <Package className="h-4 w-4 text-[#be3144]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            <AnimatedCounter value={products.length} />
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-neutral-500 uppercase">
              Customers
            </span>
            <Users className="h-4 w-4 text-[#be3144]" />
          </div>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            <AnimatedCounter value={MOCK_CUSTOMERS.length} />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Orders */}
        <div className="lg:col-span-7 rounded-xl border border-neutral-200 bg-white p-5">
          <h2 className="mb-4 text-xs font-black tracking-wider text-[#111111] uppercase">
            Recent Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-neutral-200 text-neutral-500">
                <tr>
                  <th className="py-2">Order #</th>
                  <th className="py-2">Customer</th>
                  <th className="py-2">Status</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="py-3 font-bold text-[#111111]">
                      {ord.order_number}
                    </td>
                    <td className="py-3">
                      {ord.shipping_address_snapshot.full_name}
                    </td>
                    <td className="py-3">
                      <span className="rounded bg-[#F7F7F7] px-2 py-0.5 text-[10px] font-bold uppercase text-[#be3144]">
                        {ord.order_status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-[#111111]">
                      {formatINR(ord.total_amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="lg:col-span-5 rounded-xl border border-neutral-200 bg-white p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xs font-black tracking-wider text-[#111111] uppercase">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Low Stock Variants ({lowStockVariants.length})
          </h2>
          <div className="space-y-2.5 max-h-72 overflow-y-auto">
            {lowStockVariants.map((v) => (
              <div
                key={v.id}
                className="flex items-center justify-between rounded-lg bg-[#F7F7F7] px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-bold text-[#111111] line-clamp-1">
                    {v.productName}
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {v.sku} • Size {v.size} ({v.color})
                  </p>
                </div>
                <span className="rounded bg-[#be3144]/10 px-2 py-0.5 font-bold text-[#be3144]">
                  {v.stock_quantity} left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
