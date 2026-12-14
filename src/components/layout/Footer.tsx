import Link from "next/link";
import { MapPin, Phone, Mail, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export function Footer() {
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
        <div>
          <div className="mb-4">
            <span className="font-display text-lg font-extrabold tracking-[0.2em] text-white">
              FUKREY <span className="text-[#C52E3D]">MEN&apos;S WEAR</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-neutral-400">
            Bijapur&apos;s destination for contemporary men&apos;s clothing, tailored
            formals, streetwear, and handcrafted footwear.
          </p>
          <div className="mt-5 space-y-2.5 text-xs text-neutral-400">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#C52E3D] shrink-0" />
              Main Road, Bijapur, Chhattisgarh 494444
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#C52E3D] shrink-0" />
              +91 98261 00000
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#C52E3D] shrink-0" />
              support@fukreymenswear.in
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
            Shop Categories
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/products?category=shirts" className="hover:text-white transition-colors">Shirts</Link></li>
            <li><Link href="/products?category=t-shirts" className="hover:text-white transition-colors">T-Shirts</Link></li>
            <li><Link href="/products?category=jeans" className="hover:text-white transition-colors">Jeans &amp; Denim</Link></li>
            <li><Link href="/products?category=trousers" className="hover:text-white transition-colors">Trousers</Link></li>
            <li><Link href="/products?category=formal-wear" className="hover:text-white transition-colors">Formal Wear</Link></li>
            <li><Link href="/products?category=shoes" className="hover:text-white transition-colors">Shoes &amp; Sneakers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
            Customer Care
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/account" className="hover:text-white transition-colors">My Account</Link></li>
            <li><Link href="/account?tab=orders" className="hover:text-white transition-colors">Track Order</Link></li>
            <li><Link href="/account?tab=wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
            <li><Link href="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
            <li><Link href="/account?tab=returns" className="hover:text-white transition-colors">Returns &amp; Exchanges</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-widest text-white uppercase">
            Store Info
          </h3>
          <ul className="space-y-2.5 text-xs">
            <li><Link href="/products?minDiscount=30" className="hover:text-white transition-colors">Special Offers</Link></li>
            <li><Link href="/products?sort=newest" className="hover:text-white transition-colors">New Arrivals</Link></li>
            <li><Link href="/admin/dashboard" className="hover:text-white transition-colors">Store Admin</Link></li>
          </ul>
          <div className="mt-6 rounded-lg border border-neutral-800 bg-neutral-900/60 p-3.5">
            <p className="text-[11px] font-semibold text-white">Store Timings (Bijapur)</p>
            <p className="mt-1 text-[11px] text-neutral-400">Mon – Sun: 10:00 AM – 9:30 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 px-4 py-5 text-center text-[11px] text-neutral-500">
        © {new Date().getFullYear()} Fukrey Men&apos;s Wear, Bijapur (C.G.). All rights reserved.
      </div>
    </footer>
  );
}
