import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F7] lg:flex-row">
      <AdminSidebar />
      <div className="flex-1 overflow-x-hidden">
        <header className="flex h-14 items-center justify-between border-b border-neutral-200 bg-white px-6">
          <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase">
            Fukrey Men&apos;s Wear — Management Portal
          </p>
          <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold text-white">
            Admin Role
          </span>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
