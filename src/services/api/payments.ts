import { apiRequest } from "./client";
import type {
  CreatePaymentOrderPayload,
  CreatePaymentOrderResponse,
  VerifyPaymentPayload,
  VerifyPaymentResponse,
} from "@/types/api";

export function createPaymentOrder(
  payload: CreatePaymentOrderPayload
): Promise<CreatePaymentOrderResponse> {
  return apiRequest<CreatePaymentOrderResponse>("/api/payments/create-order", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function verifyPayment(
  payload: VerifyPaymentPayload
): Promise<VerifyPaymentResponse> {
  return apiRequest<VerifyPaymentResponse>("/api/payments/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
