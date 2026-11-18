"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <main className="grid min-h-screen place-items-center px-4 text-center"><div><h1 className="text-4xl">Something went wrong</h1><p className="mt-3 text-black/60">The request could not be completed safely.</p><Button className="mt-6" onClick={reset}>Try again</Button></div></main>; }
