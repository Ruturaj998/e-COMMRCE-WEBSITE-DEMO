import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/storefront/add-to-cart";
import { formatINR } from "@/lib/utils";
import { getProductBySlug, getProducts } from "@/server/repositories/catalog-repository";

export async function generateStaticParams() { return (await getProducts()).map((product) => ({ slug: product.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const product = await getProductBySlug((await params).slug); if (!product) return {}; return { title: `Buy ${product.name} Online India`, description: product.description, openGraph: { type: "website", images: [product.image] }, alternates: { canonical: `/shop/${product.slug}` } }; }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProductBySlug((await params).slug); if (!product) notFound();
  const price = Math.min(...product.variants.map((variant) => variant.price));
  const schema = { "@context": "https://schema.org", "@type": "Product", name: product.name, image: product.image, description: product.description, sku: product.variants[0]?.sku, brand: { "@type": "Brand", name: "Vastraangan" }, offers: { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: price, highPrice: Math.max(...product.variants.map((variant) => variant.price)), offerCount: product.variants.length, availability: "https://schema.org/InStock" } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /><div className="mx-auto max-w-7xl px-4 py-5 text-sm text-black/55 lg:px-8"><Link href="/shop" className="underline">Shop</Link> / {product.name}</div><section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 md:grid-cols-2 lg:px-8"><div className="relative aspect-[3/4] overflow-hidden bg-cream"><Image src={product.image} alt={product.imageAlt} fill priority loading="eager" sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><div className="md:sticky md:top-28 md:self-start md:py-8"><p className="text-sm font-bold uppercase tracking-[.16em] text-gold">{product.category}</p><h1 className="mt-3 text-4xl sm:text-5xl">{product.name}</h1><p className="mt-5 text-2xl font-semibold text-heritage-900">{formatINR(price)}</p><p className="mt-6 leading-7 text-black/65">{product.description}</p><AddToCart product={product} /><ul className="mt-8 space-y-2 border-t pt-6 text-sm text-black/65"><li>Online stock is managed separately from the physical store.</li><li>Shipping and returns policies require client approval.</li><li>Secure payment gateway is not configured.</li></ul></div></section></>;
}
