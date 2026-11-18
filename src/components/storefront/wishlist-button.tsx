"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const key = "vastraangan-wishlist";
function read() { try { return JSON.parse(localStorage.getItem(key) ?? "[]") as string[]; } catch { return []; } }

export function WishlistButton({ productId }: { productId: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => { const frame = requestAnimationFrame(() => setSaved(read().includes(productId))); return () => cancelAnimationFrame(frame); }, [productId]);
  return <button type="button" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved} className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/90" onClick={(event) => { event.preventDefault(); const items = read(); const next = items.includes(productId) ? items.filter((id) => id !== productId) : [...items, productId]; localStorage.setItem(key, JSON.stringify(next)); setSaved(next.includes(productId)); }}><Heart size={19} className={saved ? "fill-heritage-900" : ""} /></button>;
}
