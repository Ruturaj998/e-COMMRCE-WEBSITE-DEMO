import { describe, expect, it } from "vitest";
import { productAdminSchema } from "@/lib/validations/product";

const product = { name: "Test Kurta", slug: "test-kurta", description: "Approved product copy with enough useful detail.", categoryId: "category", status: "DRAFT", featured: false, sku: "TEST-S", size: "S", colour: "Ivory", price: 1499, stock: 5, imageUrl: "/images/pattern.svg" };
describe("product validation", () => {
  it("accepts a valid admin product", () => expect(productAdminSchema.safeParse(product).success).toBe(true));
  it("rejects invalid slugs and negative stock", () => expect(productAdminSchema.safeParse({ ...product, slug: "Bad Slug", stock: -1 }).success).toBe(false));
});
