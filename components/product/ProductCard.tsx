"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Heart, Plus, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/hooks/useStore";
import { formatINR, getDiscountPercentage } from "@/lib/utils";
import { SpotlightCard } from "@/components/animations/ReactBits";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.mrp, product.selling_price);
  const primaryImg = product.images[0]?.image_url;
  const secondaryImg = product.images[1]?.image_url || primaryImg;
  const availableVariants = product.variants.filter((v) => v.stock_quantity > 0);
  const firstVariant = availableVariants[0] || product.variants[0];

  return (
    <SpotlightCard className="group flex flex-col border-neutral-200/80">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F7]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Discount & Tag */}
        {discount > 0 && (
          <span className="absolute left-2.5 top-2.5 rounded bg-[#be3144] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
            {discount}% OFF
          </span>
        )}

        {/* Rating Pill */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded bg-white/90 px-2 py-0.5 text-[11px] font-bold text-[#111111] backdrop-blur-sm">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="font-normal text-neutral-500">({product.review_count})</span>
        </div>

        {/* Wishlist Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          whileHover={{ scale: 1.08 }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-sm backdrop-blur-sm"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-[#be3144] text-[#be3144]" : "text-[#111111]"
            }`}
          />
        </motion.button>

        {/* Quick Add Bar */}
        {firstVariant && (
          <div className="absolute inset-x-2.5 bottom-2.5 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
            <button
              type="button"
              onClick={() => addToCart(product, firstVariant, 1)}
              className="flex w-full items-center justify-center gap-1.5 rounded-md bg-[#111111]/95 py-2 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm hover:bg-[#be3144]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Quick Add ({firstVariant.size})
            </button>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
        <div>
          <p className="text-[10px] sm:text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
            {product.brand}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-0.5 block text-xs sm:text-sm font-semibold text-[#111111] hover:text-[#be3144] line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-1.5 sm:mt-2">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
              <span className="text-xs sm:text-sm font-bold text-[#111111]">
                {formatINR(product.selling_price)}
              </span>
              {product.mrp > product.selling_price && (
                <span className="text-[10px] sm:text-xs text-neutral-400 line-through">
                  {formatINR(product.mrp)}
                </span>
              )}
            </div>

            {firstVariant && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.86 }}
                whileHover={{ scale: 1.08 }}
                aria-label={`Add ${product.name} to bag`}
                title={`Add to bag (${firstVariant.size})`}
                disabled={firstVariant.stock_quantity <= 0}
                onClick={() => addToCart(product, firstVariant, 1)}
                className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-[#be3144] hover:bg-[#be3144] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.25]" />
              </motion.button>
            )}
          </div>
          <p className="mt-1 text-[10px] sm:text-[11px] text-neutral-500 line-clamp-1">
            Sizes: {Array.from(new Set(availableVariants.map((v) => v.size))).join(", ") || "Out of stock"}
          </p>
        </div>
      </div>
    </SpotlightCard>
  );
}
