import { z } from "zod";

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?63|0)9\d{9}$/, "Enter a valid PH mobile number (e.g. 09171234567)"),
  province: z.string().trim().min(2, "Province is required").max(80),
  city: z.string().trim().min(2, "City/Municipality is required").max(80),
  barangay: z.string().trim().min(2, "Barangay is required").max(80),
  street: z.string().trim().min(2, "Street is required").max(120),
  houseNumber: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().default("Philippines"),
});

export const checkoutSchema = addressSchema.extend({
  email: z.string().trim().email("Valid email required").max(160),
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
  size: z.string().optional(),
  grams: z.number().optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
