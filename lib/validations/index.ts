import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  identifier: z.string().min(3, "Enter email or mobile number"),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
  otp: z.string().length(6, "OTP must be 6 digits").optional(),
});

export const addressSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Valid 10-digit mobile number required"),
  address_line: z.string().min(5, "Address line is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Valid 6-digit PIN code required"),
  landmark: z.string().optional(),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        product_id: z.string().min(1),
        variant_id: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Order must contain at least one item"),
  shipping_address: addressSchema,
  payment_method: z.enum(["razorpay", "upi", "card", "netbanking", "cod"]),
  coupon_code: z.string().optional(),
});

export const productCreateSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  category_id: z.string().min(1),
  brand: z.string().min(1),
  mrp: z.number().positive(),
  selling_price: z.number().positive(),
  is_featured: z.boolean().optional(),
  is_trending: z.boolean().optional(),
  is_new_arrival: z.boolean().optional(),
  is_best_seller: z.boolean().optional(),
  status: z.enum(["active", "inactive", "draft"]).default("active"),
});

export const categorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal("")),
  is_active: z.boolean().default(true),
});

export const couponSchema = z.object({
  coupon_code: z.string().min(3).toUpperCase(),
  discount_type: z.enum(["percentage", "fixed"]),
  discount_value: z.number().positive(),
  minimum_order_value: z.number().min(0).default(0),
  maximum_discount: z.number().positive().nullable().optional(),
  expiry_date: z.string().min(1),
  is_active: z.boolean().default(true),
});
