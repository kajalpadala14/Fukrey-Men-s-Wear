import { NextRequest, NextResponse } from "next/server";
import { validateCouponCode } from "@/services/catalog";

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json();
    if (!code || typeof subtotal !== "number") {
      return NextResponse.json(
        { valid: false, discount: 0, message: "Coupon code and subtotal required" },
        { status: 400 }
      );
    }
    const result = await validateCouponCode(code, subtotal);
    return NextResponse.json(result, { status: result.valid ? 200 : 400 });
  } catch {
    return NextResponse.json(
      { valid: false, discount: 0, message: "Failed to validate coupon" },
      { status: 500 }
    );
  }
}
