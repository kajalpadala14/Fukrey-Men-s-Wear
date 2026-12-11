"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Category, Product, SortOption } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";
import { getDiscountPercentage } from "@/lib/utils";

export function ProductListingClient({
  initialProducts,
  categories,
  initialCategory = "",
  initialSearch = "",
  initialSort = "popular",
  initialMinDiscount = 0,
}: {
  initialProducts: Product[];
  categories: Category[];
  initialCategory?: string;
  initialSearch?: string;
  initialSort?: SortOption;
  initialMinDiscount?: number;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [maxPrice, setMaxPrice] = useState<number>(7000);
  const [minDiscount, setMinDiscount] = useState<number>(initialMinDiscount);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const brands = useMemo(
    () => Array.from(new Set(initialProducts.map((p) => p.brand))),
    [initialProducts]
  );

  const sizes = useMemo(
    () =>
      Array.from(
        new Set(
          initialProducts.flatMap((p) => p.variants.map((v) => v.size))
        )
      ),
    [initialProducts]
  );

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (initialSearch) {
      const q = initialSearch.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          (p.category_name?.toLowerCase().includes(q) ?? false) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory) {
      list = list.filter(
        (p) => p.category_slug?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedBrand) {
      list = list.filter((p) => p.brand === selectedBrand);
    }

    if (selectedSize) {
      list = list.filter((p) =>
        p.variants.some((v) => v.size === selectedSize && v.stock_quantity > 0)
      );
    }

    list = list.filter((p) => p.selling_price <= maxPrice);

    if (minDiscount > 0) {
      list = list.filter(
        (p) => getDiscountPercentage(p.mrp, p.selling_price) >= minDiscount
      );
    }

    if (inStockOnly) {
      list = list.filter((p) =>
        p.variants.some((v) => v.stock_quantity > 0 && v.is_active)
      );
    }

    switch (sort) {
      case "price_asc":
        list.sort((a, b) => a.selling_price - b.selling_price);
        break;
      case "price_desc":
        list.sort((a, b) => b.selling_price - a.selling_price);
        break;
      case "newest":
        list.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      case "best_selling":
        list.sort((a, b) => Number(b.is_best_seller) - Number(a.is_best_seller));
        break;
      default:
        list.sort((a, b) => b.review_count - a.review_count);
    }

    return list;
  }, [
    initialProducts,
    initialSearch,
    selectedCategory,
    selectedBrand,
    selectedSize,
    maxPrice,
    minDiscount,
    inStockOnly,
    sort,
  ]);

  const clearAllFilters = () => {
    setSelectedCategory("");
    setSelectedBrand("");
    setSelectedSize("");
    setMaxPrice(7000);
    setMinDiscount(0);
    setInStockOnly(false);
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <h2 className="text-xs font-black tracking-widest text-[#111111] uppercase">
          FILTERS
        </h2>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-[11px] font-bold text-[#be3144] hover:underline"
        >
          CLEAR ALL
        </button>
      </div>

      {/* Categories */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase">
          Category
        </h3>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === ""}
              onChange={() => setSelectedCategory("")}
              className="accent-[#be3144]"
            />
            All Categories
          </label>
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat.slug}
                onChange={() => setSelectedCategory(cat.slug)}
                className="accent-[#be3144]"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase">
          Brand
        </h3>
        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700">
            <input
              type="radio"
              name="brand"
              checked={selectedBrand === ""}
              onChange={() => setSelectedBrand("")}
              className="accent-[#be3144]"
            />
            All Brands
          </label>
          {brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700"
            >
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === brand}
                onChange={() => setSelectedBrand(brand)}
                className="accent-[#be3144]"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold tracking-wider text-[#111111] uppercase">
            Max Price
          </h3>
          <span className="text-xs font-bold text-[#be3144]">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={7000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#be3144]"
        />
      </div>

      {/* Sizes */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {sizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(selectedSize === sz ? "" : sz)}
              className={`rounded border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                selectedSize === sz
                  ? "border-[#111111] bg-[#111111] text-white"
                  : "border-neutral-200 bg-white text-[#333333] hover:border-[#111111]"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Discount */}
      <div>
        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#111111] uppercase">
          Discount
        </h3>
        {[0, 20, 30, 40].map((d) => (
          <label
            key={d}
            className="flex cursor-pointer items-center gap-2 py-0.5 text-xs text-neutral-700"
          >
            <input
              type="radio"
              name="discount"
              checked={minDiscount === d}
              onChange={() => setMinDiscount(d)}
              className="accent-[#be3144]"
            />
            {d === 0 ? "Any Discount" : `${d}% and above`}
          </label>
        ))}
      </div>

      {/* Availability */}
      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#111111]">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="accent-[#be3144]"
        />
        In Stock Only
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Bar */}
      <div className="mb-6 flex flex-col gap-4 border-b border-neutral-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-[#111111] uppercase sm:text-2xl">
            {selectedCategory
              ? categories.find((c) => c.slug === selectedCategory)?.name ||
                "Collection"
              : initialSearch
                ? `Search: "${initialSearch}"`
                : "All Men's Wear & Footwear"}
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-neutral-300 px-3.5 py-2 text-xs font-bold text-[#111111] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-xs font-semibold text-[#111111] focus:border-[#111111] focus:outline-none"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="newest">Sort: New Arrivals</option>
            <option value="best_selling">Sort: Best Selling</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-xl border border-neutral-200 bg-white p-5">
            {FilterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-neutral-300 bg-[#F7F7F7] p-12 text-center">
              <p className="text-base font-bold text-[#111111]">
                No matching products found
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Try adjusting your filters or search query.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-[#be3144]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div
            data-lenis-prevent
            className="relative z-10 h-full w-80 overflow-y-auto bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
