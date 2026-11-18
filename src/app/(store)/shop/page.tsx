import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/storefront/product-card";
import { getProducts } from "@/server/repositories/catalog-repository";

export const metadata: Metadata = { title: "Shop Women's & Men's Clothing Online India", description: "Browse Vastraangan ethnic wear, western clothing and menswear with sizes, colours and online stock." };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; sort?: string }> }) {
  const params = await searchParams;
  const all = await getProducts();
  let products = all.filter((product) => (!params.category || product.categorySlug === params.category) && (!params.q || product.name.toLowerCase().includes(params.q.toLowerCase())));
  if (params.sort === "price-asc") products = products.sort((a, b) => a.variants[0]!.price - b.variants[0]!.price);
  if (params.sort === "price-desc") products = products.sort((a, b) => b.variants[0]!.price - a.variants[0]!.price);
  return <><section className="bg-ivory px-4 py-20 text-center"><p className="text-sm font-bold uppercase tracking-[.18em] text-gold">The complete collection</p><h1 className="mt-3 text-5xl">Find what feels like you.</h1><p className="mx-auto mt-4 max-w-2xl text-black/60">Festive details, workwear and everyday ease for modern Indian wardrobes.</p></section><section className="mx-auto max-w-7xl px-4 py-16 lg:px-8"><form className="grid gap-3 border-b border-black/10 pb-6 sm:grid-cols-[1fr_auto_auto]"><input name="q" defaultValue={params.q} placeholder="Search products" aria-label="Search products" className="min-h-11 border border-black/20 bg-white px-3" /><select name="category" defaultValue={params.category ?? ""} aria-label="Filter by category" className="min-h-11 border border-black/20 bg-white px-3"><option value="">All categories</option><option value="women-ethnic">Women&apos;s ethnic</option><option value="women-western">Women&apos;s western</option><option value="men">Men</option></select><select name="sort" defaultValue={params.sort ?? "featured"} aria-label="Sort products" className="min-h-11 border border-black/20 bg-white px-3"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select><button className="min-h-11 bg-heritage-900 px-5 font-semibold text-white sm:col-start-3">Apply</button></form><p className="mt-6 text-sm text-black/55">{products.length} products</p>{products.length ? <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="py-24 text-center"><h2 className="text-3xl">No pieces found</h2><p className="mt-3 text-black/60">Try a different search or category.</p><Link href="/shop" className="mt-6 inline-block underline">Clear filters</Link></div>}</section></>;
}
