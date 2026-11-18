import type { Metadata } from "next";
import { CartView } from "@/components/storefront/cart-view";
export const metadata: Metadata = { title: "Shopping Bag", robots: { index: false, follow: true } };
export default function CartPage() { return <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8"><CartView /></section>; }
