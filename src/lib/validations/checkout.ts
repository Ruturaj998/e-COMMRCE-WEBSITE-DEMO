import { z } from "zod";

export const checkoutSchema = z.object({
  idempotencyKey: z.string().uuid(),
  email: z.string().email(),
  phone: z.string().regex(/^\+?[0-9 ()-]{10,16}$/),
  address: z.object({
    fullName: z.string().min(2).max(100),
    line1: z.string().min(5).max(160),
    line2: z.string().max(160).optional(),
    city: z.string().min(2).max(80),
    state: z.string().min(2).max(80),
    postalCode: z.string().regex(/^[1-9][0-9]{5}$/),
    country: z.literal("IN").default("IN")
  }),
  items: z.array(z.object({ variantId: z.string().min(1), quantity: z.number().int().min(1).max(10) })).min(1).max(50)
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
