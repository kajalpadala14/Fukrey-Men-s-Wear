"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Heart,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  Zap,
  ZoomIn,
} from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/hooks/useStore";
import { formatINR, getDiscountPercentage } from "@/lib/utils";
import { ProductCard } from "@/components/product/ProductCard";
import { ShinyButton } from "@/components/animations/ReactBits";

export function ProductDetailClient({
  product,
  similarProducts,
}: {
  product: Product;
  similarProducts: Product[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [activeImage, setActiveImage] = useState(
    product.images[0]?.image_url || ""
  );
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [pincode, setPincode] = useState("494444");
  const [deliveryMsg, setDeliveryMsg] = useState(
    "Express Delivery available in Bijapur (1–2 days)"
  );

  const colors = useMemo(
    () =>
      Array.from(
        new Map(
          product.variants.map((v) => [
            v.color,
            { color: v.color, hex: v.color_hex },
          ])
        ).values()
      ),
    [product.variants]
  );

  const [selectedColor, setSelectedColor] = useState(colors[0]?.color || "");

  const variantsForColor = useMemo(
    () => product.variants.filter((v) => v.color === selectedColor),
    [product.variants, selectedColor]
  );

  const [selectedVariantId, setSelectedVariantId] = useState(
    variantsForColor.find((v) => v.stock_quantity > 0)?.id ||
      variantsForColor[0]?.id ||
      product.variants[0]?.id ||
      ""
  );

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    product.variants[0];

  const discount = getDiscountPercentage(product.mrp, product.selling_price);
  const wishlisted = isInWishlist(product.id);

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    const matching = product.variants.filter((v) => v.color === color);
    const firstInStock = matching.find((v) => v.stock_quantity > 0) || matching[0];
    if (firstInStock) setSelectedVariantId(firstInStock.id);
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setDeliveryMsg("Please enter a valid 6-digit PIN code.");
      return;
    }
    if (pincode.startsWith("494")) {
      setDeliveryMsg(
        `Same-day / Next-day delivery available for ${pincode} (Bijapur & Bastar region)!`
      );
    } else {
      setDeliveryMsg(`Standard delivery in 3–5 business days to ${pincode}.`);
    }
  };

  const handleBuyNow = () => {
    if (!selectedVariant) return;
    addToCart(product, selectedVariant, 1);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="hover:text-[#111111]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category_slug}`}
          className="hover:text-[#111111]"
        >
          {product.category_name}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#111111] line-clamp-1">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div
            onClick={() => setZoomOpen(true)}
            className="group relative aspect-[3/4] cursor-zoom-in overflow-hidden rounded-xl bg-[#F7F7F7]"
          >
            <img
              src={activeImage}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#111111] shadow">
              <ZoomIn className="h-3.5 w-3.5" />
              Click to Zoom
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImage(img.image_url)}
                  className={`h-20 w-16 overflow-hidden rounded-lg border-2 ${
                    activeImage === img.image_url
                      ? "border-[#be3144]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={img.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#be3144] uppercase">
              {product.brand}
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-2.5 flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded bg-[#111111] px-2 py-0.5 text-xs font-bold text-white">
                {product.rating.toFixed(1)}
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              </span>
              <span className="text-xs text-neutral-500">
                {product.review_count} verified ratings
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="border-y border-neutral-200 py-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-[#111111]">
                {formatINR(product.selling_price)}
              </span>
              {product.mrp > product.selling_price && (
                <>
                  <span className="text-base text-neutral-400 line-through">
                    MRP {formatINR(product.mrp)}
                  </span>
                  <span className="rounded bg-[#be3144]/10 px-2 py-0.5 text-xs font-bold text-[#be3144]">
                    ({discount}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-[11px] font-medium text-emerald-700">
              Inclusive of all taxes
            </p>
          </div>

          {/* Color Selector */}
          <div>
            <p className="mb-2 text-xs font-bold tracking-wider text-[#111111] uppercase">
              Color: <span className="text-neutral-600">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {colors.map((c) => (
                <button
                  key={c.color}
                  type="button"
                  onClick={() => handleColorSelect(c.color)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    selectedColor === c.color
                      ? "border-[#111111] bg-[#F7F7F7] text-[#111111]"
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-neutral-300"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-[#111111] uppercase">
                Select Size
              </p>
              <button
                type="button"
                onClick={() => setSizeChartOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#be3144] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" />
                Size Chart
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {variantsForColor.map((variant) => {
                const out = variant.stock_quantity <= 0;
                const active = selectedVariant?.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={out}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={`min-w-[52px] rounded-lg border px-3.5 py-2 text-xs font-bold transition-all ${
                      out
                        ? "cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-400 line-through"
                        : active
                          ? "border-[#be3144] bg-[#be3144] text-white"
                          : "border-neutral-300 bg-white text-[#111111] hover:border-[#111111]"
                    }`}
                  >
                    {variant.size}
                  </button>
                );
              })}
            </div>
            {selectedVariant && (
              <p className="mt-2 text-xs font-medium text-neutral-600">
                {selectedVariant.stock_quantity > 5 ? (
                  <span className="text-emerald-700">
                    In Stock ({selectedVariant.stock_quantity} available) • SKU:{" "}
                    {selectedVariant.sku}
                  </span>
                ) : selectedVariant.stock_quantity > 0 ? (
                  <span className="text-amber-700 font-semibold">
                    Hurry! Only {selectedVariant.stock_quantity} left in stock
                  </span>
                ) : (
                  <span className="text-[#be3144]">Out of stock</span>
                )}
              </p>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <ShinyButton
              type="button"
              disabled={!selectedVariant || selectedVariant.stock_quantity <= 0}
              onClick={() =>
                selectedVariant && addToCart(product, selectedVariant, 1)
              }
              className="flex-1 min-w-[180px]"
            >
              <ShoppingBag className="h-4 w-4" />
              ADD TO BAG
            </ShinyButton>

            <button
              type="button"
              disabled={!selectedVariant || selectedVariant.stock_quantity <= 0}
              onClick={handleBuyNow}
              className="flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-lg bg-[#111111] px-6 py-3 text-sm font-bold tracking-wide text-white uppercase hover:bg-neutral-800 disabled:opacity-50"
            >
              <Zap className="h-4 w-4 text-[#be3144]" />
              BUY NOW
            </button>

            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => toggleWishlist(product)}
              className="flex items-center justify-center rounded-lg border border-neutral-300 px-4 py-3 text-[#111111] hover:border-[#111111]"
            >
              <Heart
                className={`h-5 w-5 ${
                  wishlisted ? "fill-[#be3144] text-[#be3144]" : ""
                }`}
              />
            </button>
          </div>

          {/* Delivery Checker */}
          <div className="rounded-xl border border-neutral-200 bg-[#F7F7F7] p-4">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold text-[#111111] uppercase">
              <Truck className="h-4 w-4 text-[#be3144]" />
              Check Delivery Options
            </p>
            <form onSubmit={checkPincode} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter PIN code"
                className="flex-1 rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#111111] px-4 py-2 text-xs font-bold text-white uppercase hover:bg-[#be3144]"
              >
                Check
              </button>
            </form>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-600">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              {deliveryMsg}
            </p>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xs font-bold tracking-wider text-[#111111] uppercase">
              Product Details
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500">
              <ShieldCheck className="h-4 w-4 text-[#be3144]" />
              <span>100% Original Products • Cash on Delivery Available</span>
            </div>
          </div>

          {/* Reviews */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="border-t border-neutral-200 pt-5">
              <h2 className="mb-3 text-xs font-bold tracking-wider text-[#111111] uppercase">
                Customer Reviews ({product.reviews.length})
              </h2>
              <div className="space-y-3">
                {product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-lg border border-neutral-100 bg-[#F7F7F7] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#111111]">
                        {rev.reviewer_name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 text-[11px] font-bold text-[#111111]">
                        {rev.rating} <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-neutral-600">
                      {rev.review_text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="mt-16 border-t border-neutral-200 pt-10">
          <h2 className="mb-6 text-xl font-black tracking-tight text-[#111111] uppercase">
            SIMILAR PRODUCTS
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Image Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomOpen(false)}
            className="absolute right-6 top-6 rounded-full bg-white p-2 text-[#111111]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={activeImage}
            alt={product.name}
            className="max-h-[90vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}

      {/* Size Chart Modal */}
      {sizeChartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-black tracking-wider text-[#111111] uppercase">
                Men&apos;s Size Guide (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                className="rounded p-1 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F7F7] text-[#111111]">
                <tr>
                  <th className="p-2.5">Size</th>
                  <th className="p-2.5">Chest</th>
                  <th className="p-2.5">Waist</th>
                  <th className="p-2.5">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                <tr><td className="p-2.5 font-bold">S</td><td className="p-2.5">38</td><td className="p-2.5">30</td><td className="p-2.5">27.5</td></tr>
                <tr><td className="p-2.5 font-bold">M</td><td className="p-2.5">40</td><td className="p-2.5">32</td><td className="p-2.5">28.5</td></tr>
                <tr><td className="p-2.5 font-bold">L</td><td className="p-2.5">42</td><td className="p-2.5">34</td><td className="p-2.5">29.5</td></tr>
                <tr><td className="p-2.5 font-bold">XL</td><td className="p-2.5">44</td><td className="p-2.5">36</td><td className="p-2.5">30.5</td></tr>
                <tr><td className="p-2.5 font-bold">XXL</td><td className="p-2.5">46</td><td className="p-2.5">38</td><td className="p-2.5">31.5</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-14 z-30 flex items-center gap-2 border-t border-neutral-200 bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <button
          type="button"
          disabled={!selectedVariant || selectedVariant.stock_quantity <= 0}
          onClick={() => selectedVariant && addToCart(product, selectedVariant, 1)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#be3144] py-2.5 text-xs font-bold tracking-wider text-white uppercase disabled:opacity-50"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Bag
        </button>
        <button
          type="button"
          disabled={!selectedVariant || selectedVariant.stock_quantity <= 0}
          onClick={handleBuyNow}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#111111] py-2.5 text-xs font-bold tracking-wider text-white uppercase disabled:opacity-50"
        >
          <Zap className="h-4 w-4 text-[#be3144]" />
          Buy Now
        </button>
      </div>
    </div>
  );
}
