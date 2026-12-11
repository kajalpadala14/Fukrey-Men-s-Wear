"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Grid2X2, Home, MessageCircle, ShoppingBag } from "lucide-react";
import { useStore } from "@/hooks/useStore";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useStore();

  const whatsappUrl = `https://wa.me/919826100000?text=${encodeURIComponent(
    "Hi Fukrey Men's Wear, I want to know about your collection."
  )}`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-4 py-1.5">
        <Link
          href="/"
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            pathname === "/" ? "text-[#be3144]" : "text-neutral-700"
          }`}
        >
          {pathname === "/" && (
            <motion.span
              layoutId="mobile-nav-pill"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute -top-1.5 h-0.5 w-10 rounded-full bg-[#be3144]"
            />
          )}
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <Link
          href="/products"
          className={`relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            pathname.startsWith("/products")
              ? "text-[#be3144]"
              : "text-neutral-700"
          }`}
        >
          {pathname.startsWith("/products") && (
            <motion.span
              layoutId="mobile-nav-pill"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="absolute -top-1.5 h-0.5 w-10 rounded-full bg-[#be3144]"
            />
          )}
          <Grid2X2 className="h-5 w-5" />
          <span>Categories</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-neutral-700"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#be3144] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold text-[#15803d]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
