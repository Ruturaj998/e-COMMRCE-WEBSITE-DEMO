import { createHmac, timingSafeEqual } from "node:crypto";

export type PaymentRequest = { orderId: string; amountPaise: number; currency: "INR"; receipt: string };
export type PaymentResult = { provider: "razorpay" | "demo"; providerOrderId: string | null; status: "PENDING" | "NOT_CONFIGURED" };

export interface PaymentProvider {
  createOrder(input: PaymentRequest): Promise<PaymentResult>;
  verifyWebhook(body: string, signature: string): boolean;
}

export class DemoPaymentProvider implements PaymentProvider {
  async createOrder(): Promise<PaymentResult> { return { provider: "demo", providerOrderId: null, status: "NOT_CONFIGURED" }; }
  verifyWebhook() { return false; }
}

export class RazorpayPaymentProvider implements PaymentProvider {
  constructor(private readonly keyId: string, private readonly keySecret: string, private readonly webhookSecret: string) {}

  async createOrder(input: PaymentRequest): Promise<PaymentResult> {
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: `Basic ${Buffer.from(`${this.keyId}:${this.keySecret}`).toString("base64")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ amount: input.amountPaise, currency: input.currency, receipt: input.receipt })
    });
    if (!response.ok) throw new Error("Payment provider rejected order creation");
    const data = (await response.json()) as { id: string };
    return { provider: "razorpay", providerOrderId: data.id, status: "PENDING" };
  }

  verifyWebhook(body: string, signature: string) {
    const expected = createHmac("sha256", this.webhookSecret).update(body).digest("hex");
    if (signature.length !== expected.length) return false;
    return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  }
}
