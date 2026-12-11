import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { order_status } = await req.json();

  const allowedStatuses = [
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
  ];

  if (!allowedStatuses.includes(order_status)) {
    return NextResponse.json(
      { error: "Invalid order status" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    message: `Order ${id} status updated to ${order_status}`,
    order_id: id,
    order_status,
    updated_at: new Date().toISOString(),
  });
}
