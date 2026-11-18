import { describe, expect, it } from "vitest";
import { OrderStatus } from "@prisma/client";
import { canTransitionOrder } from "@/features/orders/status";
describe("order transitions", () => {
  it("allows pending to confirmed", () => expect(canTransitionOrder(OrderStatus.PENDING, OrderStatus.CONFIRMED)).toBe(true));
  it("prevents delivered orders from reopening", () => expect(canTransitionOrder(OrderStatus.DELIVERED, OrderStatus.PROCESSING)).toBe(false));
});
