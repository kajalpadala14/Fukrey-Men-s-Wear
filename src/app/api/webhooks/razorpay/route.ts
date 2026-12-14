import { NextRequest, NextResponse } from "next/server";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";

const processedEvents = new Set<string>();

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") ?? "";

    if (process.env.RAZORPAY_WEBHOOK_SECRET) {
      const valid = verifyRazorpayWebhookSignature(rawBody, signature);
      if (!valid) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    }

    const payload = JSON.parse(rawBody);
    const eventId = payload?.payload?.payment?.entity?.id || payload?.event;

    // Idempotent duplicate webhook handling (TRD Section 7)
    if (eventId && processedEvents.has(eventId)) {
      return NextResponse.json({ status: "already_processed" });
    }
    if (eventId) processedEvents.add(eventId);

    return NextResponse.json({ status: "ok", event: payload?.event });
  } catch {
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }
}
