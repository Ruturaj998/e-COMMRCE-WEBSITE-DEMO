import { describe, expect, it } from "vitest";
import { calculateCart } from "@/features/cart/calculations";

describe("calculateCart", () => {
  it("adds flat shipping below the threshold", () => expect(calculateCart([{ unitPrice: 500, quantity: 2 }])).toEqual({ subtotal: 1000, shipping: 99, discount: 0, tax: 0, total: 1099 }));
  it("provides free shipping at the threshold", () => expect(calculateCart([{ unitPrice: 1999, quantity: 1 }]).shipping).toBe(0));
  it("rejects invalid quantities", () => expect(() => calculateCart([{ unitPrice: 100, quantity: 0 }])).toThrow("Invalid cart line"));
});
