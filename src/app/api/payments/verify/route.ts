import { NextRequest, NextResponse } from "next/server";
import { isRazorpayConfigured, verifyRazorpaySignature } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, mode } =
      await req.json();

    if (mode === "demo" || !isRazorpayConfigured()) {
      return NextResponse.json({
        verified: true,
        payment_status: "paid",
        order_status: "confirmed",
        message: "Payment verified (Demo Mode)",
      });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { verified: false, error: "Missing Razorpay payment credentials" },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      return NextResponse.json(
        { verified: false, error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      verified: true,
      payment_status: "paid",
      order_status: "confirmed",
      message: "Payment signature verified",
    });
  } catch {
    return NextResponse.json(
      { verified: false, error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
