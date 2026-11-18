import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { demoProducts } from "@/features/products/demo-data";
import type { StoreProduct } from "@/features/products/types";

function mapProduct(product: Awaited<ReturnType<typeof queryProducts>>[number]): StoreProduct {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    category: product.category.name,
    categorySlug: product.category.slug,
    image: product.images[0]?.url ?? "/images/pattern.svg",
    imageAlt: product.images[0]?.alt ?? product.name,
    featured: product.featured,
    variants: product.variants.map((variant) => ({
      id: variant.id,
      sku: variant.sku,
      size: variant.size,
      colour: variant.colour,
      price: Number(variant.price),
      available: variant.inventory?.available ?? 0
    }))
  };
}

function queryProducts() {
  return prisma.product.findMany({
    where: { status: ProductStatus.PUBLISHED },
    include: { category: true, images: { orderBy: { position: "asc" } }, variants: { where: { isActive: true }, include: { inventory: true } } },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }]
  });
}

export async function getProducts(): Promise<StoreProduct[]> {
  if (!process.env.DATABASE_URL) return demoProducts;
  try { return (await queryProducts()).map(mapProduct); } catch { return demoProducts; }
}

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getFeaturedProducts() { return (await getProducts()).filter((product) => product.featured).slice(0, 4); }
