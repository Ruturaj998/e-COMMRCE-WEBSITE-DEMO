import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { RazorpayPaymentProvider } from "@/lib/integrations/payment";
import { MockShippingProvider } from "@/lib/integrations/shipping";
describe("integration adapters", () => {
  it("verifies Razorpay webhooks with a timing-safe signature", () => { const body = "{\"event\":\"payment.captured\"}"; const secret = "test-webhook-secret"; const signature = createHmac("sha256", secret).update(body).digest("hex"); expect(new RazorpayPaymentProvider("id", "secret", secret).verifyWebhook(body, signature)).toBe(true); });
  it("labels mock shipping as unconfigured", async () => expect(await new MockShippingProvider().quote("411001", 500)).toMatchObject({ configured: false, amount: null }));
});
