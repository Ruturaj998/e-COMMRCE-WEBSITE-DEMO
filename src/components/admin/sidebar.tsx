"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, Settings, ShoppingCart, Store, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [[BarChart3, "Overview", "/admin"], [Boxes, "Products", "/admin/products"], [ShoppingCart, "Orders", "/admin/orders"], [Users, "Customers", "/admin/customers"], [Settings, "Settings", "/admin/settings"]] as const;
export function AdminSidebar() { const pathname = usePathname(); return <aside className="border-r bg-heritage-950 text-heritage-100 lg:min-h-screen"><div className="p-5"><Link href="/" className="font-serif text-xl font-bold text-white"><span className="text-gold">✦</span> Vastraangan</Link><p className="mt-1 text-xs uppercase tracking-wider text-gold">Administration</p></div><nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1">{items.map(([Icon, label, href]) => <Link key={href} href={href} className={cn("flex min-h-11 min-w-max items-center gap-3 rounded px-3 text-sm font-medium hover:bg-white/10", pathname === href && "bg-white/10 text-white")}><Icon size={18} />{label}</Link>)}</nav><div className="hidden p-5 text-xs text-heritage-100/70 lg:block"><Store size={16} className="mb-2" />Online inventory is separate from the physical store in V1.</div></aside>; }
