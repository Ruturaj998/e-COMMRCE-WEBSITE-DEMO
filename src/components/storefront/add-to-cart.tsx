"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/cart-provider";
import type { StoreProduct } from "@/features/products/types";

export function AddToCart({ product }: { product: StoreProduct }) {
  const [selected, setSelected] = useState(product.variants[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const variant = product.variants.find((item) => item.id === selected);
  return <div className="mt-8"><p className="mb-3 text-sm font-semibold">Select size</p><div className="flex flex-wrap gap-2">{product.variants.map((item) => <button key={item.id} onClick={() => setSelected(item.id)} disabled={item.available < 1} className={`min-h-11 min-w-12 border px-3 ${selected === item.id ? "border-heritage-900 bg-heritage-900 text-white" : "border-black/20"} disabled:opacity-40`}>{item.size}</button>)}</div><p className="mt-3 text-sm text-black/60">Colour: {variant?.colour} · {variant?.available ?? 0} available online</p><Button className="mt-5 w-full" size="lg" disabled={!variant || variant.available < 1} onClick={() => { if (!variant) return; add({ variantId: variant.id, productId: product.id, slug: product.slug, name: product.name, image: product.image, size: variant.size, colour: variant.colour, price: variant.price, quantity: 1, available: variant.available }); setAdded(true); }}>{added ? "Added to bag" : "Add to bag"}</Button></div>;
}
