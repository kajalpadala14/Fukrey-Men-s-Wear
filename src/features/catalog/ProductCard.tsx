"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, Plus, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/types";
import { useStore } from "@/hooks/useStore";
import { formatINR, getDiscountPercentage } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.mrp, product.selling_price);
  const primaryImg = product.images[0]?.image_url;
  const secondaryImg = product.images[1]?.image_url || primaryImg;
  const availableVariants = product.variants.filter((v) => v.stock_quantity > 0);
  const firstVariant = availableVariants[0] || product.variants[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200/70 bg-white transition-shadow duration-300 hover:shadow-lg">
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

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded bg-[#C52E3D] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            {discount}% OFF
          </span>
        )}

        {/* Rating Pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-[#171717] backdrop-blur-sm">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="font-normal text-neutral-500">
            ({product.review_count})
          </span>
        </div>

        {/* Wishlist Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          whileHover={{ scale: 1.08 }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#171717] shadow-sm backdrop-blur-sm"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-[#C52E3D] text-[#C52E3D]" : "text-[#171717]"
            }`}
          />
        </motion.button>

        {/* Desktop Quick Add Overlay */}
        {firstVariant && (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
            <button
              type="button"
              disabled={firstVariant.stock_quantity <= 0}
              onClick={() => addToCart(product, firstVariant, 1)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#171717]/95 py-2.5 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm transition-colors hover:bg-[#C52E3D] disabled:opacity-40"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Quick Add ({firstVariant.size})
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-neutral-500 uppercase">
            {product.brand}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-1 block text-xs sm:text-sm font-semibold text-[#171717] transition-colors hover:text-[#C52E3D] line-clamp-1"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
              <span className="text-sm sm:text-base font-bold text-[#171717]">
                {formatINR(product.selling_price)}
              </span>
              {product.mrp > product.selling_price && (
                <span className="text-[11px] sm:text-xs text-neutral-400 line-through">
                  {formatINR(product.mrp)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-[10px] font-bold text-[#C52E3D] sm:hidden">
                  ({discount}% OFF)
                </span>
              )}
            </div>

            {firstVariant && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.86 }}
                whileHover={{ scale: 1.08 }}
                aria-label={`Add ${product.name} to bag`}
                title={`Quick add (${firstVariant.size})`}
                disabled={firstVariant.stock_quantity <= 0}
                onClick={() => addToCart(product, firstVariant, 1)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#171717] transition-colors hover:border-[#C52E3D] hover:bg-[#C52E3D] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-4 w-4 stroke-[2]" />
              </motion.button>
            )}
          </div>
          <p className="mt-1.5 text-[11px] text-neutral-500 line-clamp-1">
            Sizes:{" "}
            {Array.from(new Set(availableVariants.map((v) => v.size))).join(
              ", "
            ) || "Out of stock"}
          </p>
        </div>
      </div>
    </article>
  );
}
