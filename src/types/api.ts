import type { Address, Coupon, Order, OrderStatus, PaymentMethod, PaymentStatus } from "./index";

export interface ApiErrorResponse {
  error: string;
  details?: unknown;
}

export interface CreateOrderPayload {
  items: Array<{
    product_id: string;
    variant_id: string;
    quantity: number;
  }>;
  shipping_address: Omit<Address, "id"> & { id?: string };
  payment_method: PaymentMethod;
  coupon_code?: string;
}

export interface CreateOrderResponse {
  message: string;
  order: Order;
}

export interface CreatePaymentOrderPayload {
  amount: number;
  orderNumber: string;
}

export interface CreatePaymentOrderResponse {
  mode: "demo" | "live";
  razorpayOrderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  mode?: "demo" | "live";
}

export interface VerifyPaymentResponse {
  verified: boolean;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  message: string;
}

export interface ValidateCouponResponse {
  valid: boolean;
  discount: number;
  coupon?: Coupon;
  message: string;
}
