import { beforeEach, describe, expect, it } from "vitest";
import { createOrder } from "@/server/services/order-service";

const input = { idempotencyKey: "550e8400-e29b-41d4-a716-446655440000", email: "buyer@example.com", phone: "+919999999999", address: { fullName: "Demo Buyer", line1: "10 Demo Street", city: "Pune", state: "Maharashtra", postalCode: "411001", country: "IN" as const }, items: [{ variantId: "demo-1-s", quantity: 2 }] };
describe("demo checkout integration", () => {
  beforeEach(() => { delete process.env.DATABASE_URL; process.env.DEMO_CHECKOUT_ENABLED = "true"; });
  it("recalculates totals on the server and never reports payment success", async () => { const result = await createOrder(input); expect("totals" in result && result.totals).toEqual({ subtotal: 4998, shipping: 0, discount: 0, tax: 0, total: 4998 }); expect(result.paymentStatus).toBe("NOT_CONFIGURED"); expect(result.demo).toBe(true); });
  it("rejects unavailable quantities", async () => expect(createOrder({ ...input, items: [{ variantId: "demo-1-s", quantity: 99 }] })).rejects.toThrow());
});
