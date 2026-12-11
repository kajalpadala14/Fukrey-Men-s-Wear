export type UserRole = "customer" | "admin" | "staff";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "return_requested"
  | "returned"
  | "refunded";

export type PaymentMethod = "razorpay" | "upi" | "card" | "netbanking" | "cod";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url: string;
  parent_id?: string | null;
  is_active: boolean;
  display_order: number;
  product_count?: number;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  display_order: number;
  is_primary: boolean;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string;
  size: string;
  color: string;
  color_hex: string;
  price?: number;
  stock_quantity: number;
  is_active: boolean;
}

export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  review_text: string;
  reviewer_name: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category_id: string;
  category_name?: string;
  category_slug?: string;
  brand: string;
  mrp: number;
  selling_price: number;
  is_featured: boolean;
  is_trending?: boolean;
  is_new_arrival?: boolean;
  is_best_seller?: boolean;
  status: "active" | "inactive" | "draft";
  rating: number;
  review_count: number;
  images: ProductImage[];
  variants: ProductVariant[];
  reviews?: Review[];
  created_at: string;
}

export interface CartItem {
  id: string;
  product_id: string;
  variant_id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    brand: string;
    mrp: number;
    selling_price: number;
    image_url: string;
  };
  variant: {
    id: string;
    sku: string;
    size: string;
    color: string;
    color_hex: string;
    stock_quantity: number;
  };
}

export interface Address {
  id: string;
  user_id?: string;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  is_default?: boolean;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  variant_id: string;
  product_name_snapshot: string;
  sku_snapshot: string;
  selected_size: string;
  selected_color: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  image_url?: string;
}

export interface Order {
  id: string;
  user_id?: string;
  order_number: string;
  subtotal: number;
  discount_amount: number;
  shipping_charge: number;
  total_amount: number;
  coupon_code?: string;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  shipping_address_snapshot: Address;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface Coupon {
  id: string;
  coupon_code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  minimum_order_value: number;
  maximum_discount?: number | null;
  start_date: string;
  expiry_date: string;
  usage_limit?: number | null;
  used_count: number;
  is_active: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  cta_text: string;
  image_url: string;
  target_url: string;
  display_order: number;
  is_active: boolean;
}

export interface ReturnRequest {
  id: string;
  order_id: string;
  order_number: string;
  order_item_id?: string;
  product_name: string;
  customer_name: string;
  reason: string;
  return_type: "return" | "exchange";
  return_status: "requested" | "approved" | "picked_up" | "completed" | "rejected";
  refund_status: "pending" | "processed" | "not_applicable";
  created_at: string;
}

export interface CustomerSummary {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  orders_count: number;
  total_spent: number;
  created_at: string;
}

export type SortOption =
  | "popular"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "best_selling";

export interface ProductFilters {
  category?: string;
  brand?: string;
  size?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  minDiscount?: number;
  inStockOnly?: boolean;
  search?: string;
  sort?: SortOption;
}
