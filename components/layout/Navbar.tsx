"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Copy,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/lib/data/mock-store";
import { formatINR } from "@/lib/utils";

const PRIMARY_LINKS = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/products?sort=newest" },
  { label: "Shirts", href: "/products?category=shirts" },
  { label: "T-Shirts", href: "/products?category=t-shirts" },
  { label: "Jeans", href: "/products?category=jeans" },
];

const MORE_LINKS = [
  { label: "Trousers", href: "/products?category=trousers" },
  { label: "Formal Wear", href: "/products?category=formal-wear" },
  { label: "Shoes", href: "/products?category=shoes" },
  { label: "Sneakers", href: "/products?category=sneakers" },
  { label: "Jackets & Hoodies", href: "/products?category=jackets-hoodies" },
  { label: "Accessories", href: "/products?category=accessories" },
];

export function Navbar() {
  const router = useRouter();
  const { cartCount, wishlist, setIsCartOpen, showToast } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchedProducts = MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.category_name?.toLowerCase().includes(q) ?? false)
    ).slice(0, 4);
    return matchedProducts;
  }, [searchQuery]);

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText("FUKREY10");
      setCopied(true);
      showToast("Coupon code FUKREY10 copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Use code FUKREY10 at checkout");
    }
  };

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
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Prominent Offer Top Bar with Copy-to-Clipboard */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[11px] font-medium tracking-[0.1em] text-neutral-200 uppercase">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
          <span>FREE SHIPPING ABOVE ₹999</span>
          <span className="text-neutral-600">|</span>
          <span>GET 10% OFF WITH CODE</span>
          <button
            type="button"
            onClick={handleCopyCoupon}
            title="Click to copy coupon code"
            className="inline-flex items-center gap-1.5 rounded bg-[#be3144] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white transition-colors hover:bg-[#a62839]"
          >
            <span>FUKREY10</span>
            {copied ? (
              <Check className="h-3 w-3" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>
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
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#111111] font-display text-lg font-extrabold tracking-tight text-white">
              F<span className="text-[#be3144]">.</span>
            </span>
            <div className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-[0.14em] text-[#111111]">
                FUKREY
              </span>
              <span className="block text-[9px] font-bold tracking-[0.22em] text-[#be3144]">
                MEN&apos;S WEAR
              </span>
            </div>
          </Link>
        </div>

        {/* Clean Uncrowded Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {PRIMARY_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="whitespace-nowrap text-xs font-bold tracking-wider text-[#111111] uppercase transition-colors hover:text-[#be3144]"
            >
              {item.label}
            </Link>
          ))}

          {/* More Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 whitespace-nowrap text-xs font-bold tracking-wider text-[#111111] uppercase transition-colors hover:text-[#be3144]"
            >
              <span>More</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {moreOpen && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-52 rounded-xl border border-neutral-200 bg-white p-2 shadow-xl">
                  {MORE_LINKS.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#111111] hover:bg-[#F7F7F7] hover:text-[#be3144]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/products?minDiscount=25"
            className="inline-flex items-center gap-1 rounded-full bg-[#be3144]/10 px-3 py-1 text-xs font-extrabold tracking-wider text-[#be3144] uppercase transition-colors hover:bg-[#be3144] hover:text-white"
          >
            Offers
          </Link>
        </nav>

        {/* Wider Search + Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative hidden md:block w-64 lg:w-72 xl:w-80">
            <form onSubmit={handleSearch} className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tailored shirts, jeans, sneakers..."
                className="w-full rounded-lg border border-neutral-200 bg-[#F7F7F7] py-2 pl-9 pr-3 text-xs text-[#111111] placeholder:text-neutral-500 focus:border-[#111111] focus:bg-white focus:outline-none"
              />
            </form>

            {/* Live Search Suggestions */}
            {searchFocused && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">
                {suggestions.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.slug}`}
                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-[#F7F7F7]"
                  >
                    <img
                      src={p.images[0]?.image_url}
                      alt={p.name}
                      className="h-10 w-8 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#111111]">
                        {p.name}
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        {p.category_name} • {formatINR(p.selling_price)}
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
            className="flex items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
          >
            <User className="h-5 w-5" />
          </Link>

          <Link
            href="/account?tab=wishlist"
            aria-label="Wishlist"
            className="relative flex items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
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
            className="relative flex items-center rounded-md p-1.5 text-[#111111] hover:bg-neutral-100"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#be3144] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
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
            placeholder="Search tailored shirts, jeans, sneakers..."
            className="w-full rounded-md border border-neutral-200 bg-[#F7F7F7] py-2 pl-9 pr-3 text-xs text-[#111111] focus:border-[#111111] focus:bg-white focus:outline-none"
          />
        </form>
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[...PRIMARY_LINKS.slice(1), ...MORE_LINKS.slice(0, 3)].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 rounded-full border border-neutral-200 bg-[#F7F7F7] px-3 py-1 text-[11px] font-bold text-[#111111]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/products?minDiscount=25"
            className="shrink-0 rounded-full bg-[#be3144] px-3 py-1 text-[11px] font-bold text-white"
          >
            Offers
          </Link>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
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
              <span className="font-display text-lg font-extrabold tracking-[0.16em] text-[#111111]">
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
            <nav className="flex flex-col gap-2">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-2 text-sm font-semibold text-[#111111] hover:bg-[#F7F7F7]"
                >
                  {item.label}
                </Link>
              ))}
              <p className="mt-2 px-2 text-[10px] font-bold tracking-widest text-neutral-400 uppercase">
                More Categories
              </p>
              {MOCK_CATEGORIES.slice(3, 9).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-sm font-medium text-neutral-700 hover:bg-[#F7F7F7]"
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/products?minDiscount=25"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 rounded-md bg-[#be3144]/10 px-2 py-2 text-sm font-bold text-[#be3144]"
              >
                Special Offers
              </Link>
              <hr className="my-2 border-neutral-100" />
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-semibold text-[#111111] hover:bg-[#F7F7F7]"
              >
                My Account &amp; Orders
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
