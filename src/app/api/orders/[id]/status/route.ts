import { NextRequest, NextResponse } from "next/server";
import { ALLOWED_ORDER_STATUSES } from "@/constants/order";
import type { OrderStatus } from "@/types";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { order_status } = (await req.json()) as { order_status?: OrderStatus };

  if (!order_status || !ALLOWED_ORDER_STATUSES.includes(order_status)) {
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
