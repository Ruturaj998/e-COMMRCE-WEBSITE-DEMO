export type StoreVariant = { id: string; sku: string; size: string; colour: string; price: number; available: number };
export type StoreProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  categorySlug: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  variants: StoreVariant[];
};
