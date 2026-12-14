"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Banknote,
  Mail,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import type { Banner, Category, Product } from "@/types";
import { VantaHeroBackground } from "@/components/animations/VantaHeroBackground";
import { ScrollReveal, ShinyButton } from "@/components/animations/ReactBits";
import { ProductCard } from "@/features/catalog/ProductCard";
import { useStore } from "@/hooks/useStore";

const CATEGORY_SLUGS = [
  "shirts",
  "t-shirts",
  "jeans",
  "trousers",
  "shoes",
  "formal-wear",
];

const REVIEWS = [
  {
    name: "Aarav Verma",
    city: "Bijapur, C.G.",
    rating: 5,
    quote:
      "The Oxford shirt fabric feels genuinely tailored. Ordered in the morning and received it the next day in Bijapur.",
    item: "Obsidian Tailored Oxford Shirt",
  },
  {
    name: "Rohan Sahu",
    city: "Jagdalpur, C.G.",
    rating: 5,
    quote:
      "Clean fit on the selvedge denim and super comfortable court sneakers. Packaging and Cash on Delivery were seamless.",
    item: "Apex Tapered Selvedge Denim",
  },
  {
    name: "Vikram Netam",
    city: "Dantewada, C.G.",
    rating: 5,
    quote:
      "Finally a modern men's fashion store with Myntra-level curation right here in Chhattisgarh.",
    item: "Milano Structured Blazer",
  },
];

export function HomeClient({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
  banners: Banner[];
}) {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");

  const newArrivals = products.filter((p) => p.is_new_arrival).slice(0, 4);
  const bestSellers = products.filter((p) => p.is_best_seller).slice(0, 4);
  const trending = products.filter((p) => p.is_trending).slice(0, 4);

  const shopCategories = CATEGORY_SLUGS.map((slug) =>
    categories.find((c) => c.slug === slug)
  ).filter((c): c is Category => Boolean(c));

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Subscribed! Check your inbox for your 10% welcome code.");
    setEmail("");
  };

  return (
    <div className="w-full bg-white">
      {/* 3. FULL-WIDTH EDITORIAL FASHION HERO + 3D VANTA NET */}
      <section className="relative w-full overflow-hidden bg-[#171717] text-white">
        <VantaHeroBackground effect="net" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#171717]/80 via-[#171717]/40 to-transparent" />
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center lg:grid-cols-12">
          {/* Editorial Copy */}
          <div className="z-10 flex flex-col justify-center px-4 py-14 sm:px-8 sm:py-20 lg:col-span-6 lg:px-10 lg:py-28">
            <p className="text-xs font-bold tracking-[0.24em] text-[#C52E3D] uppercase">
              Autumn / Winter &apos;26 • Bijapur
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.05]">
              DRESS BETTER.
              <br />
              LOOK SHARPER.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-neutral-300 sm:text-base">
              Precision-tailored shirts, heavyweight streetwear, selvedge denim,
              and handcrafted footwear — curated for modern Indian men.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link href="/products?sort=newest">
                <ShinyButton className="w-full sm:w-auto px-7 py-3.5 text-xs tracking-[0.12em]">
                  <span>SHOP NEW ARRIVALS</span>
                  <ArrowRight className="h-4 w-4" />
                </ShinyButton>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-lg border border-white/40 px-7 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-white hover:text-[#171717]"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          </div>

          {/* Balanced Editorial Photography */}
          <div className="relative h-[380px] sm:h-[480px] lg:col-span-6 lg:h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1400&q=85"
              alt="Fukrey Men's Wear Editorial Collection"
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#171717] lg:via-[#171717]/20 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY */}
      <ScrollReveal className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              SHOP BY CATEGORY
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold tracking-wider text-[#171717] uppercase hover:text-[#C52E3D]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 sm:gap-5">
          {shopCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl bg-[#F7F7F7]"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <p className="text-sm font-bold text-white">{cat.name}</p>
                <p className="text-[11px] text-neutral-200 transition-colors group-hover:text-[#C52E3D]">
                  Explore →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* 5. NEW ARRIVALS */}
      <ScrollReveal className="bg-[#F7F7F7] py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
                Fresh In Store
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
                NEW ARRIVALS
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="text-xs font-bold tracking-wider text-[#171717] uppercase hover:text-[#C52E3D]"
            >
              See All →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 6. BEST SELLERS */}
      <ScrollReveal className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
              Customer Favorites
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              BEST SELLERS
            </h2>
          </div>
          <Link
            href="/products?sort=best_selling"
            className="text-xs font-bold tracking-wider text-[#171717] uppercase hover:text-[#C52E3D]"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* 7. PROMOTIONAL CAMPAIGN BANNER + 3D VANTA WAVES */}
      <section className="relative w-full overflow-hidden bg-[#171717] text-white">
        <VantaHeroBackground effect="waves" />
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded bg-[#C52E3D] px-3 py-1 text-[11px] font-bold tracking-widest uppercase">
              Seasonal Campaign
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              FLAT ₹200 OFF ON ORDERS ABOVE ₹1,499
            </h2>
            <p className="max-w-xl text-sm text-neutral-300">
              Upgrade your wardrobe with code{" "}
              <strong className="text-white">BIJAPUR200</strong> at checkout.
              Valid across shirts, denim, formal wear &amp; footwear.
            </p>
            <div className="pt-2">
              <Link
                href="/products?minDiscount=25"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-xs font-bold tracking-wider text-[#171717] uppercase transition-colors hover:bg-[#C52E3D] hover:text-white"
              >
                <span>SHOP OFFERS</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
                alt="Formal and Casual Men's Campaign"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRENDING COLLECTIONS */}
      <ScrollReveal className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
              Most Wanted
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              TRENDING COLLECTIONS
            </h2>
          </div>
          <Link
            href="/products?sort=popular"
            className="text-xs font-bold tracking-wider text-[#171717] uppercase hover:text-[#C52E3D]"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* 9. WHY SHOP WITH US */}
      <section className="border-y border-neutral-200 bg-[#F7F7F7] py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
              The Fukrey Promise
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              WHY SHOP WITH US
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Truck,
                title: "Express Dispatch",
                desc: "Free shipping above ₹999 with same-day dispatch in Bijapur.",
              },
              {
                icon: Award,
                title: "Verified Fabrics",
                desc: "100% authentic Giza cotton, stretch denim & full-grain leather.",
              },
              {
                icon: RotateCcw,
                title: "7-Day Easy Exchanges",
                desc: "Simple size exchanges and hassle-free returns.",
              },
              {
                icon: Banknote,
                title: "Razorpay & COD",
                desc: "Pay securely via UPI, cards, netbanking, or Cash on Delivery.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-neutral-200/80 bg-white p-6"
                >
                  <Icon className="h-6 w-6 text-[#C52E3D]" />
                  <h3 className="mt-4 text-sm font-bold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CUSTOMER REVIEWS */}
      <ScrollReveal className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C52E3D] uppercase">
              Verified Buyers
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
              CUSTOMER REVIEWS
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F7F7F7] px-4 py-1.5 text-xs font-bold text-[#171717]">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>4.8 / 5 Average Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-neutral-100 pt-3">
                <p className="text-xs font-bold text-[#171717]">{rev.name}</p>
                <p className="text-[11px] text-neutral-500">
                  {rev.city} • {rev.item}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* 11. NEWSLETTER SUBSCRIPTION */}
      <section className="border-t border-neutral-200 bg-[#F7F7F7] py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <Mail className="mx-auto h-7 w-7 text-[#C52E3D]" />
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
            JOIN THE FUKREY STYLE CLUB
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Get early access to new drops, Bijapur store exclusives, and member-only offers.
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#171717] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#C52E3D]"
            >
              SUBSCRIBE
            </button>
          </form>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C52E3D]" />
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}
