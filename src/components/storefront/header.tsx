"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/features/cart/cart-provider";

const links = [["Shop", "/shop"], ["Women", "/shop?category=women-ethnic"], ["Men", "/shop?category=men"], ["Our Story", "/about"], ["Contact", "/contact"]] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return <>
    <div className="bg-heritage-950 px-4 py-2 text-center text-xs tracking-wide text-ivory">Complimentary shipping above ₹1,999 · Demo store</div>
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto grid min-h-[72px] max-w-7xl grid-cols-[44px_1fr_auto] items-center gap-3 px-4 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <button className="grid h-11 w-11 place-items-center lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        <Link href="/" className="justify-self-center font-serif text-2xl font-bold text-heritage-900 lg:justify-self-start"><span className="text-gold">✦</span> Vastraangan</Link>
        <nav className="hidden items-center gap-7 lg:flex">{links.map(([label, href]) => <Link key={href} href={href} className="text-sm font-medium hover:text-gold">{label}</Link>)}</nav>
        <div className="flex justify-self-end"><Link href="/wishlist" className="grid h-11 w-11 place-items-center" aria-label="Wishlist"><Heart size={20} /></Link><Link href="/account" className="hidden h-11 w-11 place-items-center sm:grid" aria-label="Account"><User size={20} /></Link><Link href="/cart" className="relative grid h-11 w-11 place-items-center" aria-label={`Shopping bag with ${count} items`}><ShoppingBag size={20} />{count > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-heritage-900 px-1 text-[11px] text-white">{count}</span>}</Link></div>
      </div>
      {open && <nav className="border-t bg-white px-4 pb-4 lg:hidden">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b text-sm font-semibold">{label}</Link>)}</nav>}
    </header>
  </>;
}
