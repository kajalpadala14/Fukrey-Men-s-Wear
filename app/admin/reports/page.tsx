import { MOCK_ORDERS, MOCK_PRODUCTS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";

export default function AdminReportsPage() {
  const totalSales = MOCK_ORDERS.reduce((s, o) => s + o.total_amount, 0);
  const totalStock = MOCK_PRODUCTS.reduce(
    (s, p) => s + p.variants.reduce((vs, v) => vs + v.stock_quantity, 0),
    0
  );

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase">
        Sales &amp; Inventory Reports
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-bold text-neutral-500 uppercase">
            Monthly Gross Sales
          </p>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            {formatINR(totalSales)}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-bold text-neutral-500 uppercase">
            Total Inventory Units
          </p>
          <p className="mt-2 text-2xl font-black text-[#111111]">
            {totalStock} units
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <p className="text-xs font-bold text-neutral-500 uppercase">
            Prepaid vs COD Split
          </p>
          <p className="mt-2 text-2xl font-black text-[#be3144]">50% / 50%</p>
        </div>
      </div>
    </div>
  );
}
