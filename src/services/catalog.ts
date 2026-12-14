import {
  MOCK_BANNERS,
  MOCK_CATEGORIES,
  MOCK_COUPONS,
  MOCK_ORDERS,
  MOCK_PRODUCTS,
} from "@/lib/data/mock-store";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getDiscountPercentage } from "@/lib/utils";
import type { Banner, Category, Coupon, Order, Product, ProductFilters } from "@/types";

export async function getCategories(): Promise<Category[]> {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (!error && data && data.length > 0) {
      return data as Category[];
    }
  }
  return MOCK_CATEGORIES;
}

export async function getBanners(): Promise<Banner[]> {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("banners")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (!error && data && data.length > 0) {
      return data as Banner[];
    }
  }
  return MOCK_BANNERS;
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const supabase = await createServerSupabaseClient();
  let products: Product[] = [];

  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)")
      .eq("status", "active");

    if (!error && data && data.length > 0) {
      products = data.map((row: Record<string, unknown>) => {
        const cat = row.category as { name?: string; slug?: string } | null;
        return {
          ...(row as unknown as Product),
          category_name: cat?.name,
          category_slug: cat?.slug,
        };
      });
    }
  }

  if (products.length === 0) {
    products = [...MOCK_PRODUCTS];
  }

  // Apply filtering
  if (filters.category) {
    const catSlug = filters.category.toLowerCase();
    products = products.filter(
      (p) =>
        p.category_slug?.toLowerCase() === catSlug ||
        p.category_name?.toLowerCase() === catSlug
    );
  }

  if (filters.brand) {
    const brandQuery = filters.brand.toLowerCase();
    products = products.filter((p) => p.brand.toLowerCase() === brandQuery);
  }

  if (filters.size) {
    const sizeQuery = filters.size.toLowerCase();
    products = products.filter((p) =>
      p.variants.some((v) => v.size.toLowerCase() === sizeQuery && v.stock_quantity > 0)
    );
  }

  if (filters.color) {
    const colorQuery = filters.color.toLowerCase();
    products = products.filter((p) =>
      p.variants.some((v) => v.color.toLowerCase().includes(colorQuery))
    );
  }

  if (typeof filters.minPrice === "number") {
    products = products.filter((p) => p.selling_price >= filters.minPrice!);
  }

  if (typeof filters.maxPrice === "number") {
    products = products.filter((p) => p.selling_price <= filters.maxPrice!);
  }

  if (typeof filters.minDiscount === "number" && filters.minDiscount > 0) {
    products = products.filter(
      (p) => getDiscountPercentage(p.mrp, p.selling_price) >= filters.minDiscount!
    );
  }

  if (filters.inStockOnly) {
    products = products.filter((p) =>
      p.variants.some((v) => v.stock_quantity > 0 && v.is_active)
    );
  }

  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.category_name?.toLowerCase().includes(q) ?? false) ||
        p.description.toLowerCase().includes(q)
    );
  }

  // Sorting
  switch (filters.sort) {
    case "price_asc":
      products.sort((a, b) => a.selling_price - b.selling_price);
      break;
    case "price_desc":
      products.sort((a, b) => b.selling_price - a.selling_price);
      break;
    case "newest":
      products.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      break;
    case "best_selling":
      products.sort((a, b) => Number(b.is_best_seller) - Number(a.is_best_seller));
      break;
    case "popular":
    default:
      products.sort((a, b) => b.review_count - a.review_count);
      break;
  }

  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug || p.id === slug) ?? null;
}

export async function validateCouponCode(
  code: string,
  subtotal: number
): Promise<{ valid: boolean; discount: number; coupon?: Coupon; message: string }> {
  const normalized = code.trim().toUpperCase();
  const coupon = MOCK_COUPONS.find(
    (c) => c.coupon_code === normalized && c.is_active
  );

  if (!coupon) {
    return { valid: false, discount: 0, message: "Invalid or expired coupon code." };
  }

  if (new Date(coupon.expiry_date) < new Date()) {
    return { valid: false, discount: 0, message: "This coupon has expired." };
  }

  if (subtotal < coupon.minimum_order_value) {
    return {
      valid: false,
      discount: 0,
      message: `Minimum order of ₹${coupon.minimum_order_value} required for ${normalized}.`,
    };
  }

  let discount =
    coupon.discount_type === "percentage"
      ? Math.round((subtotal * coupon.discount_value) / 100)
      : coupon.discount_value;

  if (coupon.maximum_discount && discount > coupon.maximum_discount) {
    discount = coupon.maximum_discount;
  }

  return {
    valid: true,
    discount,
    coupon,
    message: `Coupon ${normalized} applied! You saved ₹${discount}.`,
  };
}

export async function getOrders(): Promise<Order[]> {
  return MOCK_ORDERS;
}
