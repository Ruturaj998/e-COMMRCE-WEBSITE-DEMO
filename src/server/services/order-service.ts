import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations/checkout";
import { calculateCart } from "@/features/cart/calculations";
import { demoProducts } from "@/features/products/demo-data";

export class CheckoutError extends Error {
  constructor(message: string, public readonly status = 400) { super(message); }
}

function demoCheckout(input: CheckoutInput) {
  const variants = demoProducts.flatMap((product) => product.variants.map((variant) => ({ ...variant, productName: product.name })));
  const lines = input.items.map((item) => {
    const variant = variants.find((entry) => entry.id === item.variantId);
    if (!variant || variant.available < item.quantity) throw new CheckoutError("A selected item is unavailable or has insufficient stock.", 409);
    return { unitPrice: variant.price, quantity: item.quantity };
  });
  const totals = calculateCart(lines);
  return { orderNumber: `DEMO-${Date.now()}`, status: "PENDING" as const, paymentStatus: "NOT_CONFIGURED" as const, totals, demo: true };
}

export async function createOrder(payload: unknown, userId?: string) {
  const input = checkoutSchema.parse(payload);
  if (!process.env.DATABASE_URL) {
    if (process.env.DEMO_CHECKOUT_ENABLED === "false") throw new CheckoutError("Checkout is not configured.", 503);
    return demoCheckout(input);
  }

  const existing = await prisma.order.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
  if (existing) return { orderNumber: existing.orderNumber, status: existing.status, paymentStatus: "PENDING" as const, demo: false };

  return prisma.$transaction(async (tx) => {
    const variants = await tx.productVariant.findMany({
      where: { id: { in: input.items.map((item) => item.variantId) }, isActive: true },
      include: { product: true, inventory: true }
    });
    if (variants.length !== input.items.length) throw new CheckoutError("One or more products are unavailable.", 409);

    const lines = input.items.map((item) => {
      const variant = variants.find((entry) => entry.id === item.variantId)!;
      if (!variant.inventory || variant.inventory.available < item.quantity) throw new CheckoutError(`${variant.product.name} does not have enough stock.`, 409);
      return { item, variant, unitPrice: Number(variant.price), quantity: item.quantity };
    });
    const settings = await tx.storeSettings.findUnique({ where: { id: "primary" } });
    const totals = calculateCart(lines, Number(settings?.freeShippingThreshold ?? 1999), Number(settings?.flatShippingRate ?? 99));

    for (const line of lines) {
      const updated = await tx.inventory.updateMany({
        where: { variantId: line.variant.id, available: { gte: line.quantity } },
        data: { available: { decrement: line.quantity }, reserved: { increment: line.quantity } }
      });
      if (updated.count !== 1) throw new CheckoutError(`${line.variant.product.name} went out of stock.`, 409);
    }

    const orderNumber = `VAS-${Date.now().toString(36).toUpperCase()}`;
    const order = await tx.order.create({
      data: {
        orderNumber,
        idempotencyKey: input.idempotencyKey,
        userId,
        email: input.email,
        phone: input.phone,
        shippingAddress: input.address,
        subtotal: new Prisma.Decimal(totals.subtotal),
        shippingTotal: new Prisma.Decimal(totals.shipping),
        grandTotal: new Prisma.Decimal(totals.total),
        items: { create: lines.map(({ item, variant, unitPrice }) => ({
          variantId: variant.id,
          productName: variant.product.name,
          sku: variant.sku,
          size: variant.size,
          colour: variant.colour,
          quantity: item.quantity,
          unitPrice: new Prisma.Decimal(unitPrice),
          total: new Prisma.Decimal(unitPrice * item.quantity)
        })) },
        payments: { create: { provider: "demo", idempotencyKey: `payment:${input.idempotencyKey}`, amount: new Prisma.Decimal(totals.total) } },
        shipment: { create: { provider: "mock" } }
      }
    });
    return { orderNumber: order.orderNumber, status: order.status, paymentStatus: "PENDING" as const, totals, demo: false };
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}
