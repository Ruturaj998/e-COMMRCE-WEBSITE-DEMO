import type { Metadata } from "next";
import { CheckoutForm } from "@/components/storefront/checkout-form";
export const metadata: Metadata = { title: "Secure Checkout", robots: { index: false, follow: false } };
export default function CheckoutPage() { return <section className="mx-auto max-w-5xl px-4 py-16"><p className="text-sm font-bold uppercase tracking-wider text-gold">Demo checkout</p><h1 className="mt-2 text-4xl">Delivery and order details</h1><div className="mt-10"><CheckoutForm /></div></section>; }
