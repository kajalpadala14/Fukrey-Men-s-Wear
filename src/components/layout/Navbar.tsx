"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { MOCK_PRODUCTS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";

const NAV_LINKS = [
  { label: "New Arrivals", href: "/products?sort=newest" },
  { label: "Shirts", href: "/products?category=shirts" },
  { label: "T-Shirts", href: "/products?category=t-shirts" },
  { label: "Jeans", href: "/products?category=jeans" },
  { label: "Trousers", href: "/products?category=trousers" },
  { label: "Shoes", href: "/products?category=shoes" },
  { label: "Formal Wear", href: "/products?category=formal-wear" },
];

export function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.category_name?.toLowerCase().includes(q) ?? false)
    ).slice(0, 4);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    if (!q) {
      router.push("/products");
      return;
    }
    router.push(`/products?search=${encodeURIComponent(q)}`);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
      {/* 1. Slim Announcement Bar */}
      <div className="bg-[#171717] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-neutral-200 uppercase">
        <span>FREE SHIPPING ABOVE ₹999</span>
        <span className="mx-2.5 text-[#C52E3D]">•</span>
        <span className="hidden sm:inline">BIJAPUR&apos;S PREMIER MEN&apos;S STORE</span>
        <span className="mx-2.5 hidden text-[#C52E3D] sm:inline">•</span>
        <span>
          USE CODE <strong className="font-bold text-white">FUKREY10</strong> FOR 10% OFF
        </span>
      </div>

      {/* 2. Sticky Navigation */}
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-md p-2 text-[#171717] hover:bg-[#F7F7F7] xl:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#171717] font-display text-lg font-extrabold tracking-tight text-white">
              F<span className="text-[#C52E3D]">.</span>
            </span>
            <div className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-[0.18em] text-[#171717]">
                FUKREY
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.24em] text-[#C52E3D]">
                MEN&apos;S WEAR
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Categories */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:flex 2xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-xs font-semibold tracking-[0.08em] text-[#171717] uppercase transition-colors hover:text-[#C52E3D]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Search + Account / Wishlist / Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block w-60 lg:w-72">
            <form onSubmit={handleSearch} className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search shirts, jeans, shoes..."
                className="w-full rounded-full border border-neutral-200 bg-[#F7F7F7] py-2 pl-9 pr-4 text-xs text-[#171717] placeholder:text-neutral-500 transition-colors focus:border-[#171717] focus:bg-white focus:outline-none"
              />
            </form>

            {searchFocused && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">
                {suggestions.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="flex items-center gap-3 px-3.5 py-2.5 transition-colors hover:bg-[#F7F7F7]"
                  >
                    <img
                      src={p.images[0]?.image_url}
                      alt={p.name}
                      className="h-10 w-8 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#171717]">
                        {p.name}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        {p.brand} • {formatINR(p.selling_price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/account"
            aria-label="Account"
            className="flex items-center justify-center rounded-full p-2 text-[#171717] transition-colors hover:bg-[#F7F7F7]"
          >
            <User className="h-5 w-5" />
          </Link>

          <Link
            href="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative flex items-center justify-center rounded-full p-2 text-[#171717] transition-colors hover:bg-[#F7F7F7]"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C52E3D] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Shopping Bag"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center justify-center rounded-full p-2 text-[#171717] transition-colors hover:bg-[#F7F7F7]"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C52E3D] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search & Quick Links */}
      <div className="border-t border-neutral-100 px-4 py-2 md:hidden space-y-2">
        <form onSubmit={handleSearch} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shirts, jeans, shoes..."
            className="w-full rounded-full border border-neutral-200 bg-[#F7F7F7] py-2 pl-9 pr-4 text-xs text-[#171717] focus:border-[#171717] focus:bg-white focus:outline-none"
          />
        </form>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 rounded-full border border-neutral-200 bg-[#F7F7F7] px-3 py-1 text-[11px] font-semibold text-[#171717]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>

      {/* Mobile Drawer (rendered outside sticky backdrop-blur header so fixed inset-0 covers full viewport) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[70] flex xl:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            data-lenis-prevent
            className="relative z-10 flex h-[100dvh] w-72 flex-col bg-white p-6 shadow-2xl overflow-y-auto"
          >
            <div className="mb-6 flex items-center justify-between border-b border-neutral-100 pb-4">
              <span className="font-display text-base font-extrabold tracking-[0.18em] text-[#171717]">
                FUKREY <span className="text-[#C52E3D]">MEN&apos;S</span>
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
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-semibold text-[#171717] hover:bg-[#F7F7F7]"
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-semibold text-[#171717] hover:bg-[#F7F7F7] hover:text-[#C52E3D]"
                >
                  {item.label}
                </Link>
              ))}
              <hr className="my-2 border-neutral-100" />
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-semibold text-[#171717] hover:bg-[#F7F7F7]"
              >
                My Account &amp; Orders
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
