"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/features/cart/cart-provider";
import { calculateCart } from "@/features/cart/calculations";
import { formatINR } from "@/lib/utils";

export function CartView() {
  const { items, update, remove } = useCart();
  if (!items.length) return <div className="py-24 text-center"><h1 className="text-4xl">Your bag is waiting</h1><p className="mt-3 text-black/60">Add a piece that feels like you.</p><Button asChild className="mt-7"><Link href="/shop">Explore the collection</Link></Button></div>;
  const totals = calculateCart(items.map((item) => ({ unitPrice: item.price, quantity: item.quantity })));
  return <div className="grid gap-10 lg:grid-cols-[1fr_360px]"><div>{items.map((item) => <article key={item.variantId} className="grid grid-cols-[100px_1fr] gap-4 border-b py-5 sm:grid-cols-[130px_1fr]"><div className="relative aspect-[3/4] bg-cream"><Image src={item.image} alt={item.name} fill sizes="130px" className="object-cover" /></div><div><Link href={`/shop/${item.slug}`} className="font-serif text-xl font-semibold">{item.name}</Link><p className="mt-1 text-sm text-black/55">{item.colour} · Size {item.size}</p><p className="mt-3 font-semibold">{formatINR(item.price)}</p><div className="mt-4 flex flex-wrap items-center gap-3"><div className="flex border"><button className="grid h-11 w-11 place-items-center" onClick={() => update(item.variantId, item.quantity - 1)} aria-label="Decrease quantity"><Minus size={16} /></button><span className="grid h-11 min-w-10 place-items-center" aria-live="polite">{item.quantity}</span><button className="grid h-11 w-11 place-items-center" onClick={() => update(item.variantId, item.quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div><button className="flex min-h-11 items-center gap-2 text-sm text-red-700" onClick={() => remove(item.variantId)}><Trash2 size={16} /> Remove</button></div></div></article>)}</div><aside className="h-fit bg-ivory p-6"><h2 className="text-2xl">Order summary</h2><div className="mt-6 space-y-3 text-sm"><p className="flex justify-between"><span>Subtotal</span><strong>{formatINR(totals.subtotal)}</strong></p><p className="flex justify-between"><span>Shipping</span><strong>{totals.shipping ? formatINR(totals.shipping) : "Free"}</strong></p><p className="flex justify-between border-t pt-4 text-base"><span>Total</span><strong>{formatINR(totals.total)}</strong></p></div><Button asChild className="mt-6 w-full" size="lg"><Link href="/checkout">Checkout</Link></Button><p className="mt-4 text-xs text-black/55">Final prices and stock are verified again on the server.</p></aside></div>;
}
