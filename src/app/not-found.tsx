import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() { return <main className="grid min-h-screen place-items-center bg-ivory px-4 text-center"><div><p className="text-sm font-bold uppercase tracking-wider text-gold">404</p><h1 className="mt-3 text-5xl">This page has moved</h1><p className="mt-4 text-black/60">The piece or page you requested could not be found.</p><Button asChild className="mt-7"><Link href="/shop">Return to shop</Link></Button></div></main>; }
