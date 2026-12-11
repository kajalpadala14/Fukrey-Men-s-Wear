import { NextRequest, NextResponse } from "next/server";
import { createOrderSchema } from "@/lib/validations";
import { getOrders, getProducts, validateCouponCode } from "@/services/catalog";
import { generateOrderNumber } from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

export async function GET() {
  const orders = await getOrders();
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { items, shipping_address, payment_method, coupon_code } = parsed.data;
    const allProducts = await getProducts();

    let subtotal = 0;
    const orderItems: OrderItem[] = [];

    // Server-side price & stock validation (TRD Section 7 & 8)
    for (const item of items) {
      const product = allProducts.find((p) => p.id === item.product_id);
      if (!product || product.status !== "active") {
        return NextResponse.json(
          { error: `Product ${item.product_id} is unavailable` },
          { status: 400 }
        );
      }

      const variant = product.variants.find((v) => v.id === item.variant_id);
      if (!variant || !variant.is_active) {
        return NextResponse.json(
          { error: `Selected variant for ${product.name} is unavailable` },
          { status: 400 }
        );
      }

      if (variant.stock_quantity < item.quantity) {
        return NextResponse.json(
          {
            error: `Only ${variant.stock_quantity} left in stock for ${product.name} (${variant.size} / ${variant.color})`,
          },
          { status: 409 }
        );
      }

      const unitPrice = variant.price ?? product.selling_price;
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;

      orderItems.push({
        id: `oi-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        order_id: "",
        product_id: product.id,
        variant_id: variant.id,
        product_name_snapshot: product.name,
        sku_snapshot: variant.sku,
        selected_size: variant.size,
        selected_color: variant.color,
        quantity: item.quantity,
        unit_price: unitPrice,
        total_price: totalPrice,
        image_url: product.images[0]?.image_url,
      });
    }

    let discountAmount = 0;
    if (coupon_code) {
      const couponResult = await validateCouponCode(coupon_code, subtotal);
      if (couponResult.valid) {
        discountAmount = couponResult.discount;
      }
    }

    const shippingCharge = subtotal - discountAmount >= 999 ? 0 : 79;
    const totalAmount = Math.max(0, subtotal - discountAmount + shippingCharge);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      order_number: generateOrderNumber(),
      subtotal,
      discount_amount: discountAmount,
      shipping_charge: shippingCharge,
      total_amount: totalAmount,
      coupon_code: coupon_code || undefined,
      payment_method,
      payment_status: payment_method === "cod" ? "pending" : "pending",
      order_status: payment_method === "cod" ? "confirmed" : "pending",
      shipping_address_snapshot: {
        id: `addr-${Date.now()}`,
        ...shipping_address,
      },
      items: orderItems,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        message: "Order created successfully",
        order: newOrder,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process order" },
      { status: 500 }
    );
  }
}
