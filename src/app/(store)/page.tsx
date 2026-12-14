import { getBanners, getCategories, getProducts } from "@/services/catalog";
import { HomeClient } from "@/features/catalog/HomeClient";

export default async function HomePage() {
  const [categories, products, banners] = await Promise.all([
    getCategories(),
    getProducts(),
    getBanners(),
  ]);

  return (
    <HomeClient
      categories={categories}
      products={products}
      banners={banners}
    />
  );
}
