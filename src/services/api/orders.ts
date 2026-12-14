import { apiRequest } from "./client";
import type { CreateOrderPayload, CreateOrderResponse } from "@/types/api";

export function createOrder(
  payload: CreateOrderPayload
): Promise<CreateOrderResponse> {
  return apiRequest<CreateOrderResponse>("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
