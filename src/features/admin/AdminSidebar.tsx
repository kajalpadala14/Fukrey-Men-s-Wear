"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Boxes,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Store,
  Tag,
  Users,
} from "lucide-react";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Inventory", href: "/admin/inventory", icon: Boxes },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Coupons", href: "/admin/coupons", icon: Tag },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  return (
    <aside className="flex w-full flex-col bg-[#111111] text-neutral-300 lg:w-64 lg:min-h-screen shrink-0">
      <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-4">
        <Link href="/admin/dashboard" className="leading-none">
          <span className="block text-sm font-black tracking-[0.18em] text-white">
            FUKREY <span className="text-[#be3144]">ADMIN</span>
          </span>
          <span className="mt-0.5 block text-[10px] text-neutral-400">
            Bijapur Store Console
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded border border-neutral-700 px-2 py-1 text-[10px] font-bold text-white hover:border-[#be3144]"
        >
          <Store className="h-3 w-3 text-[#be3144]" />
          Store
        </Link>
      </div>

      <nav className="flex flex-row gap-1 overflow-x-auto p-3 lg:flex-1 lg:flex-col">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#be3144] text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-neutral-800 p-3">
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0 text-[#be3144]" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
