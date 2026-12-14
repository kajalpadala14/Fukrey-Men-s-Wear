import type { ValidateCouponResponse } from "@/types/api";

export async function validateCoupon(
  code: string,
  subtotal: number
): Promise<ValidateCouponResponse> {
  const response = await fetch("/api/coupons/validate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, subtotal }),
  });

  return (await response.json()) as ValidateCouponResponse;
}
