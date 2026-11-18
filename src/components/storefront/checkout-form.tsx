"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/features/cart/cart-provider";
import { calculateCart } from "@/features/cart/calculations";
import { formatINR } from "@/lib/utils";

const formSchema = z.object({ email: z.string().email(), phone: z.string().min(10), fullName: z.string().min(2), line1: z.string().min(5), line2: z.string().optional(), city: z.string().min(2), state: z.string().min(2), postalCode: z.string().regex(/^[1-9][0-9]{5}$/) });
type FormValues = z.infer<typeof formSchema>;

export function CheckoutForm() {
  const { items, clear } = useCart();
  const [result, setResult] = useState<{ orderNumber: string; demo: boolean } | null>(null);
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(formSchema) });
  if (!items.length && !result) return <div className="py-20 text-center"><h2 className="text-3xl">Your bag is empty</h2></div>;
  if (result) return <div className="mx-auto max-w-xl bg-ivory p-8 text-center"><p className="text-sm font-bold uppercase tracking-wider text-gold">Order received</p><h2 className="mt-3 text-3xl">{result.orderNumber}</h2><p className="mt-4 text-black/65">{result.demo ? "This is a demo confirmation. No payment was collected and no shipment was created." : "Your order is pending payment confirmation."}</p></div>;
  const totals = calculateCart(items.map((item) => ({ unitPrice: item.price, quantity: item.quantity })));
  const submit = async (values: FormValues) => {
    setServerError("");
    const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idempotencyKey: crypto.randomUUID(), email: values.email, phone: values.phone, address: { fullName: values.fullName, line1: values.line1, line2: values.line2, city: values.city, state: values.state, postalCode: values.postalCode, country: "IN" }, items: items.map((item) => ({ variantId: item.variantId, quantity: item.quantity })) }) });
    const data = await response.json();
    if (!response.ok) { setServerError(data.error ?? "Checkout failed"); return; }
    setResult(data); clear();
  };
  return <div className="grid gap-10 lg:grid-cols-[1fr_360px]"><form onSubmit={handleSubmit(submit)} className="space-y-5"><div><label htmlFor="email" className="mb-1 block font-semibold">Email</label><Input id="email" type="email" autoComplete="email" {...register("email")} />{errors.email && <p className="text-sm text-red-700">Enter a valid email.</p>}</div><div><label htmlFor="phone" className="mb-1 block font-semibold">Phone</label><Input id="phone" autoComplete="tel" {...register("phone")} /></div><h2 className="border-t pt-6 text-2xl">Delivery address</h2>{[["fullName", "Full name"], ["line1", "Address line 1"], ["line2", "Address line 2 (optional)"], ["city", "City"], ["state", "State"], ["postalCode", "PIN code"]].map(([name, label]) => <div key={name}><label htmlFor={name} className="mb-1 block font-semibold">{label}</label><Input id={name} autoComplete={name === "postalCode" ? "postal-code" : undefined} {...register(name as keyof FormValues)} />{errors[name as keyof FormValues] && <p className="text-sm text-red-700">Please check this field.</p>}</div>)}{serverError && <p role="alert" className="bg-red-50 p-3 text-red-800">{serverError}</p>}<Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? "Creating order…" : "Place demo order"}</Button><p className="text-sm text-black/55">Razorpay and shipping are not configured. This flow never reports a fake successful payment.</p></form><aside className="h-fit bg-ivory p-6"><h2 className="text-2xl">Summary</h2>{items.map((item) => <p key={item.variantId} className="mt-3 flex justify-between gap-4 text-sm"><span>{item.name} × {item.quantity}</span><strong>{formatINR(item.price * item.quantity)}</strong></p>)}<p className="mt-5 flex justify-between border-t pt-4"><span>Total</span><strong>{formatINR(totals.total)}</strong></p></aside></div>;
}
