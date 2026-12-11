import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/services/catalog";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const similarProducts = allProducts
    .filter((p) => p.id !== product.id && p.category_id === product.category_id)
    .slice(0, 4);

  return (
    <ProductDetailClient
      product={product}
      similarProducts={
        similarProducts.length > 0
          ? similarProducts
          : allProducts.filter((p) => p.id !== product.id).slice(0, 4)
      }
    />
  );
}
