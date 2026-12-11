import { NextResponse } from "next/server";
import { getProducts } from "@/services/catalog";

export async function GET() {
  const products = await getProducts();
  const inventory = products.flatMap((product) =>
    product.variants.map((variant) => ({
      variant_id: variant.id,
      product_id: product.id,
      product_name: product.name,
      category_name: product.category_name,
      sku: variant.sku,
      size: variant.size,
      color: variant.color,
      stock_quantity: variant.stock_quantity,
      low_stock: variant.stock_quantity <= 5,
    }))
  );
  return NextResponse.json({ inventory });
}
