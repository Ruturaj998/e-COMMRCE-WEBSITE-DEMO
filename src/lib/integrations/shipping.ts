export type ShippingQuote = { configured: boolean; amount: number | null; estimatedDays: string | null; message: string };
export interface ShippingProvider { quote(postalCode: string, weightGrams: number): Promise<ShippingQuote>; }

export class MockShippingProvider implements ShippingProvider {
  async quote(_postalCode: string, _weightGrams: number): Promise<ShippingQuote> {
    void _postalCode;
    void _weightGrams;
    return { configured: false, amount: null, estimatedDays: null, message: "Shipping provider is not configured for production." };
  }
}
