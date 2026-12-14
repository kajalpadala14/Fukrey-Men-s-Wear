import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { SITE_CONFIG } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: SITE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercentage(mrp: number, sellingPrice: number): number {
  if (mrp <= 0 || sellingPrice >= mrp) return 0;
  return Math.round(((mrp - sellingPrice) / mrp) * 100);
}

export function calculateOrderTotals(subtotal: number, discount = 0) {
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    subtotal === 0 || discountedSubtotal >= SITE_CONFIG.shipping.freeThreshold
      ? 0
      : SITE_CONFIG.shipping.standardCharge;
  const total = discountedSubtotal + shipping;

  return { subtotal, discount, shipping, total };
}

export function generateOrderNumber(): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `FUK-${datePart}-${randomPart}`;
}
