import { NextRequest, NextResponse } from "next/server";
import { getRazorpayInstance, isRazorpayConfigured } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const { amount, orderNumber } = await req.json();

    if (!amount || typeof amount !== "number" || amount <= 0) {
      return NextResponse.json(
        { error: "Valid payable amount required" },
        { status: 400 }
      );
    }

    const razorpay = getRazorpayInstance();
    if (!razorpay || !isRazorpayConfigured()) {
      // Safe demo mode when Razorpay keys are not yet configured
      return NextResponse.json({
        mode: "demo",
        razorpayOrderId: `order_demo_${Date.now()}`,
        amount: Math.round(amount * 100),
        currency: "INR",
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_demo",
      });
    }

    const rpOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: orderNumber || `rcpt_${Date.now()}`,
    });

    return NextResponse.json({
      mode: "live",
      razorpayOrderId: rpOrder.id,
      amount: rpOrder.amount,
      currency: rpOrder.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to create Razorpay order" },
      { status: 500 }
    );
  }
}
