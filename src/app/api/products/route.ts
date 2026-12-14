import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/services/catalog";
import { productCreateSchema } from "@/lib/validations";
import type { SortOption } from "@/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const products = await getProducts({
      category: searchParams.get("category") ?? undefined,
      brand: searchParams.get("brand") ?? undefined,
      size: searchParams.get("size") ?? undefined,
      color: searchParams.get("color") ?? undefined,
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
      minDiscount: searchParams.get("minDiscount")
        ? Number(searchParams.get("minDiscount"))
        : undefined,
      inStockOnly: searchParams.get("inStockOnly") === "true",
      search: searchParams.get("search") ?? undefined,
      sort: (searchParams.get("sort") as SortOption) ?? "popular",
    });

    return NextResponse.json({ products, count: products.length });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = productCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        message: "Product validated and created",
        product: {
          id: `prod-${Date.now()}`,
          ...parsed.data,
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
