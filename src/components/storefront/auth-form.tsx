"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (mode === "register") {
      const response = await fetch("/api/auth/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) { setError((await response.json()).error ?? "Registration failed"); setPending(false); return; }
    }
    const result = await signIn("credentials", { email: data.email, password: data.password, redirect: false });
    if (result?.error) { setError("Email or password is incorrect, or the database is not configured."); setPending(false); return; }
    router.push("/account"); router.refresh();
  }
  return <form onSubmit={submit} className="mt-8 space-y-5">{mode === "register" && <div><label htmlFor="name" className="mb-1 block font-semibold">Name</label><Input id="name" name="name" autoComplete="name" required minLength={2} /></div>}<div><label htmlFor="email" className="mb-1 block font-semibold">Email</label><Input id="email" name="email" type="email" autoComplete="email" required /></div><div><label htmlFor="password" className="mb-1 block font-semibold">Password</label><Input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={8} /></div>{error && <p role="alert" className="bg-red-50 p-3 text-sm text-red-800">{error}</p>}<Button className="w-full" size="lg" disabled={pending}>{pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</Button></form>;
}
