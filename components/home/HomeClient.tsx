"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Banknote,
  Camera,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import type { Banner, Category, Product } from "@/types";
import { VantaHeroBackground } from "@/components/animations/VantaHeroBackground";
import {
  AnimatedCounter,
  BlurText,
  ScrollReveal,
  ShinyButton,
} from "@/components/animations/ReactBits";
import { ProductCard } from "@/components/product/ProductCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CURATED_SLUGS = [
  "shirts",
  "t-shirts",
  "jeans",
  "trousers",
  "shoes",
  "formal-wear",
];

const CUSTOMER_REVIEWS = [
  {
    name: "Aarav Verma",
    city: "Bijapur, C.G.",
    rating: 5,
    quote:
      "Best men's wear store in Bijapur. The Giza cotton Oxford shirt fits like custom tailoring and arrived the very next day.",
    item: "Obsidian Tailored Oxford Shirt",
  },
  {
    name: "Rohan Sahu",
    city: "Jagdalpur, C.G.",
    rating: 5,
    quote:
      "Ordered selvedge jeans and court sneakers together. Packaging was premium and COD was super smooth.",
    item: "Apex Tapered Selvedge Denim",
  },
  {
    name: "Vikram Netam",
    city: "Dantewada, C.G.",
    rating: 5,
    quote:
      "Finally a Myntra-level men's fashion store right here in Bastar. Formal blazer quality easily beats mall brands.",
    item: "Milano Structured Blazer",
  },
];

const INSTAGRAM_POSTS = [
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=75",
  "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=600&q=75",
];

export function HomeClient({
  categories,
  products,
  banners,
}: {
  categories: Category[];
  products: Product[];
  banners: Banner[];
}) {
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const newArrivals = products.filter((p) => p.is_new_arrival).slice(0, 4);
  const trending = products.filter((p) => p.is_trending).slice(0, 4);
  const bestSellers = products.filter((p) => p.is_best_seller).slice(0, 4);
  const footwear = products
    .filter((p) =>
      ["shoes", "sneakers", "sandals"].includes(p.category_slug || "")
    )
    .slice(0, 4);

  const curatedCategories = CURATED_SLUGS.map((slug) =>
    categories.find((c) => c.slug === slug)
  ).filter((c): c is Category => Boolean(c));

  useGSAP(() => {
    if (!heroVisualRef.current) return;
    gsap.to(heroVisualRef.current, {
      yPercent: 6,
      ease: "none",
      scrollTrigger: {
        trigger: heroVisualRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <div>
      {/* HERO SECTION: Full-height dark editorial split with subtle spotlight + grain */}
      <section className="relative overflow-hidden bg-[#0e0e0e] text-white">
        {/* Subtle spotlight & grain (no tech network lines) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(190,49,68,0.22),transparent_52%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.06),transparent_45%)]"
        />
        <div
          aria-hidden="true"
          className="bg-editorial-grain pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:col-span-6 lg:px-14 lg:py-20">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#be3144]" />
              <span>Bijapur&apos;s Flagship Men&apos;s Store</span>
            </div>

            <h1 className="mt-5 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl leading-[0.98]">
              <BlurText text="ELEVATE YOUR EVERYDAY FIT" />
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              {banners[0]?.subtitle ||
                "Sharp tailoring, heavyweight streetwear, selvedge denim & handcrafted footwear — delivered across Bijapur & India."}
            </p>

            {/* Full-width mobile / inline desktop CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link href="/products" className="w-full sm:w-auto">
                <ShinyButton className="w-full sm:w-auto px-7 py-3.5 text-sm">
                  <span>SHOP NEW ARRIVALS</span>
                  <ArrowRight className="h-4 w-4" />
                </ShinyButton>
              </Link>
              <Link
                href="/products?category=formal-wear"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg border-2 border-white px-7 py-3 text-sm font-bold tracking-wider text-white uppercase transition-all hover:bg-white hover:text-[#111111]"
              >
                Explore Formals
              </Link>
            </div>

            {/* Larger Stats Strip with Dividers */}
            <div className="mt-10 grid grid-cols-3 divide-x divide-white/20 border-t border-white/15 pt-6">
              <div className="pr-3 sm:pr-6">
                <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  <AnimatedCounter value={5000} suffix="+" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-300">
                  Happy Customers
                </p>
              </div>
              <div className="px-3 sm:px-6">
                <p className="font-display text-3xl font-extrabold text-[#be3144] sm:text-4xl">
                  <AnimatedCounter value={11} suffix="+" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-300">
                  Categories
                </p>
              </div>
              <div className="pl-3 sm:pl-6">
                <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  <AnimatedCounter value={100} suffix="%" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-300">
                  Verified Quality
                </p>
              </div>
            </div>
          </div>

          {/* Right Edge-to-Edge 3-Product Fashion Collage */}
          <div
            ref={heroVisualRef}
            className="grid grid-cols-12 gap-2.5 px-4 pb-10 lg:col-span-6 lg:p-0"
          >
            {/* Primary Large Fashion Shot */}
            <Link
              href="/products?category=shirts"
              className="group relative col-span-7 min-h-[340px] sm:min-h-[460px] lg:min-h-[580px] overflow-hidden rounded-xl lg:rounded-none"
            >
              <img
                src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=85"
                alt="Tailored Men's Shirts — Winter-Spring Edit '26"
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#111111] shadow">
                Shirts from ₹1,499
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#be3144] uppercase">
                  Featured Drop
                </p>
                <p className="font-display text-2xl font-extrabold tracking-wide text-white sm:text-3xl">
                  WINTER-SPRING EDIT &apos;26
                </p>
              </div>
            </Link>

            {/* Stacked 2 Fashion Shots on Right Edge */}
            <div className="col-span-5 grid grid-rows-2 gap-2.5">
              <Link
                href="/products?category=sneakers"
                className="group relative overflow-hidden rounded-xl lg:rounded-none"
              >
                <img
                  src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"
                  alt="Urban Monochrome Court Sneakers"
                  fetchPriority="high"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded bg-[#111111]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                  Sneakers from ₹2,799
                </span>
              </Link>

              <Link
                href="/products?category=jeans"
                className="group relative overflow-hidden rounded-xl lg:rounded-none"
              >
                <img
                  src="https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
                  alt="Selvedge Denim Jeans"
                  fetchPriority="high"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded bg-[#be3144] px-2.5 py-1 text-[11px] font-bold text-white">
                  Denim from ₹1,999
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP DIRECTLY UNDER HERO */}
      <section className="border-b border-neutral-200 bg-[#F7F7F7]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Truck className="h-5 w-5 text-[#be3144] shrink-0" />
            <span className="text-xs font-bold text-[#111111]">
              Free Shipping above ₹999
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <RotateCcw className="h-5 w-5 text-[#be3144] shrink-0" />
            <span className="text-xs font-bold text-[#111111]">
              7-Day Easy Returns
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Banknote className="h-5 w-5 text-[#be3144] shrink-0" />
            <span className="text-xs font-bold text-[#111111]">
              Cash on Delivery
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#be3144] shrink-0" />
            <span className="text-xs font-bold text-[#111111]">
              100% Secure Payment
            </span>
          </div>
        </div>
      </section>

      {/* CURATED WARDROBE (6 Categories with Hover Zoom) */}
      <ScrollReveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              SHOP BY CATEGORY
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#be3144]"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {curatedCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl bg-[#F7F7F7]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <p className="font-display text-lg font-bold tracking-wide text-white uppercase">
                  {cat.name}
                </p>
                <p className="text-[11px] font-semibold text-neutral-200 group-hover:text-[#be3144]">
                  Explore →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </ScrollReveal>

      {/* NEW ARRIVALS */}
      <ScrollReveal className="bg-[#F7F7F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
                Fresh In Store
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
                NEW ARRIVALS
              </h2>
            </div>
            <Link
              href="/products?sort=newest"
              className="text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#be3144]"
            >
              See All →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* PROMOTIONAL VANTA WAVES BANNER */}
      <section className="relative overflow-hidden bg-[#111111] py-14 text-white">
        <VantaHeroBackground effect="waves" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded bg-[#be3144] px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
              <Tag className="h-3.5 w-3.5" />
              <span>Limited Time Offer</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
              FLAT ₹200 OFF ON ORDERS ABOVE ₹1,499
            </h2>
            <p className="mt-1 text-sm text-neutral-200">
              Use code <strong className="text-white">BIJAPUR200</strong> at checkout.
              Valid on clothing &amp; footwear.
            </p>
          </div>
          <Link href="/products?minDiscount=25">
            <ShinyButton>
              <span>CLAIM OFFER</span>
              <ArrowRight className="h-4 w-4" />
            </ShinyButton>
          </Link>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <ScrollReveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Most Wanted
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              TRENDING NOW
            </h2>
          </div>
          <Link
            href="/products?sort=popular"
            className="text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#be3144]"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* VISIT OUR STORE IN BIJAPUR + GOOGLE RATING */}
      <section className="bg-[#111111] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-400">
              <Star className="h-3.5 w-3.5 fill-amber-400" />
              <span>4.8★ Google Store Rating (320+ Reviews)</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight">
              VISIT OUR STORE IN BIJAPUR
            </h2>
            <p className="text-sm text-neutral-300">
              Main Road, Bijapur, Chhattisgarh 494444 • Open Daily 10:00 AM – 9:30 PM
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Bijapur,Chhattisgarh+494444"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#111111]"
          >
            <MapPin className="h-4 w-4 text-[#be3144]" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </section>

      {/* SHOES & SNEAKERS COLLECTION */}
      <ScrollReveal className="bg-[#F7F7F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
                Step Up
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
                SHOES &amp; SNEAKERS COLLECTION
              </h2>
            </div>
            <Link
              href="/products?category=sneakers"
              className="text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#be3144]"
            >
              Shop Footwear →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {footwear.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* BEST SELLERS */}
      <ScrollReveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Customer Favorites
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              BEST SELLERS
            </h2>
          </div>
          <Link
            href="/products?sort=best_selling"
            className="text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#be3144]"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* CUSTOMER REVIEWS */}
      <ScrollReveal className="bg-[#F7F7F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Verified Buyers
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              LOVED ACROSS CHHATTISGARH
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CUSTOMER_REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#333333]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-neutral-100 pt-3">
                  <p className="text-xs font-bold text-[#111111]">{rev.name}</p>
                  <p className="text-[11px] text-neutral-500">
                    {rev.city} • {rev.item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* INSTAGRAM FEED */}
      <ScrollReveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Style Community
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#111111] uppercase sm:text-4xl">
              STYLE IT WITH @FUKREYMENSWEAR
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#111111] px-4 py-2 text-xs font-bold tracking-wider text-[#111111] uppercase hover:bg-[#111111] hover:text-white"
          >
            <Camera className="h-4 w-4 text-[#be3144]" />
            Follow Us
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((src, idx) => (
            <a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl bg-[#F7F7F7]"
            >
              <img
                src={src}
                alt={`Fukrey Men's Wear lookbook ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </a>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
