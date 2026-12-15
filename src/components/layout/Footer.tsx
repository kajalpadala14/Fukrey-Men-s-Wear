"use client";

import Link from "next/link";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/hooks/useStore";

export function Footer() {
  const { storeSettings } = useStore();

  return (
    <footer className="mt-auto bg-[#171717] text-neutral-300">
      {/* Trust Strip */}
      <div className="border-b border-neutral-800">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3.5">
            <Truck className="h-5 w-5 text-[#C52E3D] shrink-0" />
            <div>
              <p className="text-xs font-bold tracking-wider text-white uppercase">
                Fast Delivery Across India
              </p>
              <p className="text-xs text-neutral-400">
                Same-day dispatch in Bijapur, Chhattisgarh
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <RotateCcw className="h-5 w-5 text-[#C52E3D] shrink-0" />
            <div>
              <p className="text-xs font-bold tracking-wider text-white uppercase">
                7-Day Easy Returns
              </p>
              <p className="text-xs text-neutral-400">
                Hassle-free size exchange &amp; refunds
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <ShieldCheck className="h-5 w-5 text-[#C52E3D] shrink-0" />
            <div>
              <p className="text-xs font-bold tracking-wider text-white uppercase">
                100% Secure Payments
              </p>
              <p className="text-xs text-neutral-400">
                UPI, Cards, NetBanking via Razorpay &amp; COD
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-10">
        {/* Brand & Contact Information */}
        <div>
          <div className="mb-3">
            <span className="font-display text-lg font-extrabold tracking-[0.2em] text-white">
              FUKREY <span className="text-[#C52E3D]">MEN&apos;S WEAR</span>
            </span>
            <p className="mt-1 text-xs font-semibold text-white">
              {storeSettings.tagline}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-neutral-400">
            {storeSettings.description}
          </p>

          <div className="mt-5 space-y-2.5 text-xs">
            <p className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
              Contact Information
            </p>
            <a
              href={storeSettings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-neutral-300 transition-colors hover:text-white"
            >
              <MapPin className="mt-0.5 h-4 w-4 text-[#C52E3D] shrink-0" />
              <span>{storeSettings.address}</span>
            </a>
            <a
              href={storeSettings.phoneHref}
              className="flex items-center gap-2 text-neutral-300 transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#C52E3D] shrink-0" />
              <span>{storeSettings.phone}</span>
            </a>
            <div className="flex items-start gap-2 text-neutral-300">
              <Clock className="mt-0.5 h-4 w-4 text-[#C52E3D] shrink-0" />
              <div>
                <p>{storeSettings.timings}</p>
                <p className="text-[10px] text-neutral-500">
                  {storeSettings.timingsNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Shop Categories */}
        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
            Shop Categories
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link href="/products?category=shirts" className="hover:text-white transition-colors">
                Men&apos;s Shirts
              </Link>
            </li>
            <li>
              <Link href="/products?category=t-shirts" className="hover:text-white transition-colors">
                T-Shirts
              </Link>
            </li>
            <li>
              <Link href="/products?category=jeans" className="hover:text-white transition-colors">
                Jeans &amp; Pants
              </Link>
            </li>
            <li>
              <Link href="/products?category=casual-wear" className="hover:text-white transition-colors">
                Casual Wear
              </Link>
            </li>
            <li>
              <Link href="/products?category=shoes" className="hover:text-white transition-colors">
                Shoes &amp; Sandals
              </Link>
            </li>
            <li>
              <Link href="/products?category=formal-wear" className="hover:text-white transition-colors">
                Formal Wear
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
            Customer Care
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li>
              <Link href="/account" className="hover:text-white transition-colors">
                My Account
              </Link>
            </li>
            <li>
              <Link href="/account?tab=orders" className="hover:text-white transition-colors">
                Track Order
              </Link>
            </li>
            <li>
              <Link href="/account?tab=wishlist" className="hover:text-white transition-colors">
                Wishlist
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-white transition-colors">
                Shopping Bag
              </Link>
            </li>
            <li>
              <Link href="/account?tab=returns" className="hover:text-white transition-colors">
                Returns &amp; Exchanges
              </Link>
            </li>
          </ul>
        </div>

        {/* Follow Us & Store Location Card */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold tracking-widest text-white uppercase">
            Follow Us &amp; Visit Store
          </h3>

          <div className="flex flex-wrap gap-2">
            {storeSettings.whatsappUrl && (
              <a
                href={storeSettings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            )}
            {storeSettings.instagramUrl && (
              <a
                href={storeSettings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C52E3D]"
              >
                <span>Instagram</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {storeSettings.facebookUrl && (
              <a
                href={storeSettings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C52E3D]"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <a
            href={storeSettings.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-neutral-800 bg-neutral-900/70 p-4 transition-colors hover:border-neutral-600"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">
                Bijapur Store Listing
              </span>
              <span className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                {storeSettings.rating}
                <Star className="h-3 w-3 fill-amber-400" />
                <span className="text-neutral-300">
                  ({storeSettings.reviewCount})
                </span>
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-neutral-400">
              Open directions in Google Maps →
            </p>
          </a>
        </div>
      </div>

      <div className="border-t border-neutral-800 px-4 py-5 text-[11px] text-neutral-500">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 sm:flex-row sm:px-6 lg:px-10">
          <span>© 2026 Fukrey Men&apos;s Wear. All Rights Reserved.</span>
          <Link
            href="/admin"
            className="text-neutral-500 transition-colors hover:text-white"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
