import type { OrderStatus } from "@/types";

export const ALLOWED_ORDER_STATUSES: readonly OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
  "return_requested",
  "returned",
  "refunded",
] as const;

export const STORAGE_KEYS = {
  cart: "fukrey_cart",
  wishlist: "fukrey_wishlist",
  orders: "fukrey_orders",
  addresses: "fukrey_addresses",
} as const;
