import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(3).max(120),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(20).max(5000),
  categoryId: z.string().min(1),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  featured: z.boolean().default(false)
});

export const productAdminSchema = productSchema.extend({
  sku: z.string().trim().min(3).max(64),
  size: z.string().trim().min(1).max(20),
  colour: z.string().trim().min(2).max(40),
  price: z.coerce.number().positive().max(1000000),
  stock: z.coerce.number().int().min(0).max(1000000),
  imageUrl: z.string().startsWith("/").default("/images/pattern.svg")
});

export type ProductInput = z.infer<typeof productSchema>;
