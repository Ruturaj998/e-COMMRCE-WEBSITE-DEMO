export type PriceLine = { unitPrice: number; quantity: number };

export function calculateCart(lines: PriceLine[], freeShippingThreshold = 1999, flatShippingRate = 99) {
  if (lines.some((line) => line.quantity < 1 || !Number.isInteger(line.quantity) || line.unitPrice < 0)) throw new Error("Invalid cart line");
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const shipping = subtotal >= freeShippingThreshold ? 0 : flatShippingRate;
  return { subtotal, shipping, discount: 0, tax: 0, total: subtotal + shipping };
}
