"use client";
import { useEffect, useState } from "react";
import { ProductCard } from "./product-card";
import type { StoreProduct } from "@/features/products/types";

export function WishlistView({ products }: { products: StoreProduct[] }) {
  const [ids, setIds] = useState<string[] | null>(null);
  useEffect(() => { const frame = requestAnimationFrame(() => { try { setIds(JSON.parse(localStorage.getItem("vastraangan-wishlist") ?? "[]")); } catch { setIds([]); } }); return () => cancelAnimationFrame(frame); }, []);
  if (ids === null) return <p>Loading saved pieces…</p>;
  const saved = products.filter((product) => ids.includes(product.id));
  if (!saved.length) return <div className="py-20 text-center"><h2 className="text-3xl">No saved pieces yet</h2><p className="mt-3 text-black/60">Tap the heart on a product to keep it here.</p></div>;
  return <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{saved.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
