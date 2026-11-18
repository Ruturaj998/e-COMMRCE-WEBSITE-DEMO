import type { StoreProduct } from "./types";

const source = [
  ["Gulnaar Handblock Kurta Set", "gulnaar-handblock-kurta-set", "Women's Ethnic", "women-ethnic", 2499, "Emerald", "product-01.svg"],
  ["Meher Chanderi Anarkali", "meher-chanderi-anarkali", "Women's Ethnic", "women-ethnic", 2899, "Ivory", "product-02.svg"],
  ["Avani Indigo Co-ord Set", "avani-indigo-coord-set", "Women's Ethnic", "women-ethnic", 1899, "Indigo", "product-03.svg"],
  ["Noor Embroidered Saree", "noor-embroidered-saree", "Women's Ethnic", "women-ethnic", 2999, "Forest", "product-04.svg"],
  ["Aira Linen Blend Dress", "aira-linen-blend-dress", "Women's Western", "women-western", 1699, "Sand", "product-05.svg"],
  ["Tara Pleated Blouse", "tara-pleated-blouse", "Women's Western", "women-western", 1199, "Mocha", "product-06.svg"],
  ["Ira Wide-Leg Trousers", "ira-wide-leg-trousers", "Women's Western", "women-western", 1499, "Olive", "product-07.svg"],
  ["Maya Wrap Midi Dress", "maya-wrap-midi-dress", "Women's Western", "women-western", 1999, "Sage", "product-08.svg"],
  ["Arav Tailored Cotton Shirt", "arav-tailored-cotton-shirt", "Men", "men", 1399, "Ivory", "product-09.svg"],
  ["Kabir Textured Nehru Jacket", "kabir-textured-nehru-jacket", "Men", "men", 2699, "Forest", "product-10.svg"],
  ["Ritvik Slim-Fit Trousers", "ritvik-slim-fit-trousers", "Men", "men", 1799, "Charcoal", "product-11.svg"],
  ["Dev Handloom Kurta", "dev-handloom-kurta", "Men", "men", 1599, "Natural", "product-12.svg"]
] as const;

export const demoProducts: StoreProduct[] = source.map(([name, slug, category, categorySlug, price, colour, image], productIndex) => ({
  id: `demo-${productIndex + 1}`,
  name,
  slug,
  category,
  categorySlug,
  image: `/images/${image}`,
  imageAlt: `${name} from the Vastraangan demo collection`,
  description: `${name} combines the warmth of Indian design with a comfortable, contemporary silhouette. This is clearly labelled demo catalogue copy and must be replaced with approved product details before launch.`,
  featured: [0, 1, 4, 9].includes(productIndex),
  variants: ["S", "M", "L", "XL"].map((size, variantIndex) => ({
    id: `demo-${productIndex + 1}-${size.toLowerCase()}`,
    sku: `VAS-${String(productIndex + 1).padStart(3, "0")}-${size}`,
    size,
    colour,
    price,
    available: 12 + variantIndex
  }))
}));
