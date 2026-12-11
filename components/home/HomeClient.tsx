"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Sparkles, Tag } from "lucide-react";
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

export function HomeClient({
  categories,
  products,
  banners,
}: {
  categories: Category[];
  products: Product[];
  banners: Banner[];
}) {
  const heroImgRef = useRef<HTMLDivElement>(null);
  const newArrivals = products.filter((p) => p.is_new_arrival).slice(0, 4);
  const trending = products.filter((p) => p.is_trending).slice(0, 4);
  const bestSellers = products.filter((p) => p.is_best_seller).slice(0, 4);
  const footwear = products
    .filter((p) =>
      ["shoes", "sneakers", "sandals"].includes(p.category_slug || "")
    )
    .slice(0, 4);

  useGSAP(() => {
    if (!heroImgRef.current) return;
    gsap.to(heroImgRef.current, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: heroImgRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <div>
      {/* HERO SECTION WITH VANTA.JS NET + REACT BITS + GSAP */}
      <section className="relative overflow-hidden bg-[#111111] text-white">
        <VantaHeroBackground effect="net" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-transparent" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-24 lg:px-8">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-neutral-200 uppercase backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#be3144]" />
              <span>Bijapur&apos;s Flagship Men&apos;s Store</span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              <BlurText text="ELEVATE YOUR EVERYDAY FIT" />
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
              {banners[0]?.subtitle ||
                "Precision-tailored shirts, heavyweight streetwear, selvedge denim, and handcrafted footwear — curated for modern Indian men."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/products">
                <ShinyButton>
                  <span>SHOP NEW ARRIVALS</span>
                  <ArrowRight className="h-4 w-4" />
                </ShinyButton>
              </Link>
              <Link
                href="/products?category=formal-wear"
                className="rounded-lg border border-white/25 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-[#111111]"
              >
                Explore Formals
              </Link>
            </div>

            {/* Animated Counters */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6 max-w-lg">
              <div>
                <p className="text-2xl font-black text-white">
                  <AnimatedCounter value={5000} suffix="+" />
                </p>
                <p className="text-[11px] text-neutral-400">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-black text-[#be3144]">
                  <AnimatedCounter value={11} suffix="+" />
                </p>
                <p className="text-[11px] text-neutral-400">Men&apos;s Categories</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">
                  <AnimatedCounter value={100} suffix="%" />
                </p>
                <p className="text-[11px] text-neutral-400">Verified Quality</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={heroImgRef}
              className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-white/15 shadow-2xl"
            >
              <img
                src={banners[0]?.image_url}
                alt="Fukrey Men's Wear Collection"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#be3144] uppercase">
                  Featured Drop
                </p>
                <p className="text-lg font-bold text-white">
                  {banners[0]?.title || "WINTER-SPRING EDIT '26"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <ScrollReveal className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl bg-[#F7F7F7]"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-sm font-bold text-white">{cat.name}</p>
                <p className="text-[10px] font-medium text-neutral-300 group-hover:text-[#be3144]">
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
              <h2 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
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

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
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
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
              FLAT ₹200 OFF ON ORDERS ABOVE ₹1,499
            </h2>
            <p className="mt-1 text-sm text-neutral-300">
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
            <h2 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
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
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>

      {/* SHOES & SNEAKERS COLLECTION */}
      <ScrollReveal className="bg-[#F7F7F7] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
                Step Up
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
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
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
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
            <h2 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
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
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
