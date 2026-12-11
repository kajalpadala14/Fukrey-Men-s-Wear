"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/products?sort=newest" },
  { label: "Shirts", href: "/products?category=shirts" },
  { label: "T-Shirts", href: "/products?category=t-shirts" },
  { label: "Jeans", href: "/products?category=jeans" },
  { label: "Trousers", href: "/products?category=trousers" },
  { label: "Shoes", href: "/products?category=shoes" },
  { label: "Formal Wear", href: "/products?category=formal-wear" },
  { label: "Offers", href: "/products?minDiscount=30" },
];

export function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      router.push("/products");
      return;
    }
    router.push(`/products?search=${encodeURIComponent(q)}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Announcement Bar */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-white uppercase">
        <span>FREE SHIPPING ABOVE ₹999</span>
        <span className="mx-2 text-[#be3144]">•</span>
        <span className="hidden sm:inline">BIJAPUR&apos;S PREMIER MEN&apos;S FASHION</span>
        <span className="mx-2 hidden text-[#be3144] sm:inline">•</span>
        <span>USE CODE <strong className="text-[#be3144]">FUKREY10</strong> FOR 10% OFF</span>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-md p-2 text-[#111111] hover:bg-neutral-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#111111] text-base font-black tracking-tighter text-white">
              F<span className="text-[#be3144]">.</span>
            </span>
            <div className="leading-none">
              <span className="block text-sm font-black tracking-[0.16em] text-[#111111] sm:text-base">
                FUKREY
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.22em] text-[#be3144]">
                MEN&apos;S WEAR
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Categories */}
        <nav className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-xs font-bold tracking-wider text-[#111111] uppercase transition-colors hover:text-[#be3144]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <form
            onSubmit={handleSearch}
            className="relative hidden w-52 md:block xl:w-64"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shirts, sneakers..."
              className="w-full rounded-md border border-neutral-200 bg-[#F7F7F7] py-1.5 pl-9 pr-3 text-xs text-[#111111] placeholder:text-neutral-500 focus:border-[#111111] focus:bg-white focus:outline-none"
            />
          </form>

          <Link
            href="/admin/dashboard"
            title="Admin Dashboard"
            className="hidden items-center gap-1 rounded-md border border-neutral-200 px-2.5 py-1.5 text-[11px] font-semibold text-[#111111] hover:border-[#111111] sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#be3144]" />
            <span>Admin</span>
          </Link>

          <Link
            href="/account"
            aria-label="Account"
            className="flex flex-col items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
          >
            <User className="h-5 w-5" />
          </Link>

          <Link
            href="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative flex flex-col items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#be3144] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Shopping Bag"
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#be3144] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar & Quick Category Strip */}
      <div className="border-t border-neutral-100 px-4 py-2 md:hidden space-y-2">
        <form onSubmit={handleSearch} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for shirts, jeans, sneakers..."
            className="w-full rounded-md border border-neutral-200 bg-[#F7F7F7] py-2 pl-9 pr-3 text-xs text-[#111111] focus:border-[#111111] focus:bg-white focus:outline-none"
          />
        </form>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_LINKS.slice(1).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 rounded-full border border-neutral-200 bg-[#F7F7F7] px-3 py-1 text-[11px] font-bold text-[#111111] active:bg-[#111111] active:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            data-lenis-prevent
            className="relative z-10 flex h-full w-72 flex-col bg-white p-6 shadow-2xl overflow-y-auto"
          >
            <div className="mb-6 flex items-center justify-between border-b border-neutral-100 pb-4">
              <span className="text-sm font-black tracking-[0.18em] text-[#111111]">
                FUKREY <span className="text-[#be3144]">MEN&apos;S</span>
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-semibold text-[#111111] hover:bg-[#F7F7F7] hover:text-[#be3144]"
                >
                  {item.label}
                </Link>
              ))}
              <hr className="my-2 border-neutral-100" />
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-semibold text-[#111111] hover:bg-[#F7F7F7]"
              >
                My Account & Orders
              </Link>
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-semibold text-[#be3144] hover:bg-[#F7F7F7]"
              >
                Admin Dashboard
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
