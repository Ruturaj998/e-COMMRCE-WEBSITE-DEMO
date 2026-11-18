import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { formatINR } from "@/lib/utils";
import type { StoreProduct } from "@/features/products/types";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({ product }: { product: StoreProduct }) {
  const fromPrice = Math.min(...product.variants.map((variant) => variant.price));
  return <article className="group min-w-0"><Link href={`/shop/${product.slug}`} className="relative block aspect-[3/4] overflow-hidden bg-cream"><WishlistButton productId={product.id} /><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />{product.featured && <Badge className="absolute left-3 top-3">Featured</Badge>}</Link><div className="pt-4"><p className="text-xs uppercase tracking-wider text-black/55">{product.category}</p><h3 className="mt-1 min-h-12 font-sans text-base font-semibold"><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3><p className="mt-2 font-semibold text-heritage-900">{formatINR(fromPrice)}</p></div></article>;
}
