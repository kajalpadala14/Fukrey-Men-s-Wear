import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ variant_id: string }> }
) {
  const { variant_id } = await context.params;
  const { stock_quantity } = await req.json();

  if (typeof stock_quantity !== "number" || stock_quantity < 0) {
    return NextResponse.json(
      { error: "Stock quantity must be a non-negative integer" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    variant_id,
    stock_quantity,
    updated_at: new Date().toISOString(),
  });
}
