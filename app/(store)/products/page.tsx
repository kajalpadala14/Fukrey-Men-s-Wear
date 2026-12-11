import { Suspense } from "react";
import { getCategories, getProducts } from "@/services/catalog";
import { ProductListingClient } from "@/components/product/ProductListingClient";
import type { SortOption } from "@/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
    minDiscount?: string;
  }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading catalog...</div>}>
      <ProductListingClient
        initialProducts={products}
        categories={categories}
        initialCategory={params.category ?? ""}
        initialSearch={params.search ?? ""}
        initialSort={(params.sort as SortOption) ?? "popular"}
        initialMinDiscount={params.minDiscount ? Number(params.minDiscount) : 0}
      />
    </Suspense>
  );
}
