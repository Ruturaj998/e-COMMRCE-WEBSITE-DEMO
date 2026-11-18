import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { prisma } from "@/lib/db/prisma";
import { formatINR } from "@/lib/utils";

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  const orders = process.env.DATABASE_URL && session?.user.id ? await prisma.order.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 50 }) : [];
  return <main className="min-h-screen bg-ivory px-4 py-16"><div className="mx-auto max-w-5xl"><Link href="/account" className="underline">Back to account</Link><h1 className="mt-6 text-4xl">Order history</h1>{orders.length ? <div className="mt-8 overflow-x-auto bg-white"><table className="w-full min-w-[600px] text-left"><thead><tr className="border-b"><th className="p-4">Order</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4">Total</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id} className="border-b"><td className="p-4 font-semibold">{order.orderNumber}</td><td className="p-4">{order.createdAt.toLocaleDateString("en-IN")}</td><td className="p-4">{order.status}</td><td className="p-4">{formatINR(Number(order.grandTotal))}</td></tr>)}</tbody></table></div> : <div className="mt-8 bg-white p-8"><h2 className="text-2xl">No saved orders</h2><p className="mt-2 text-black/60">Database-backed orders will appear here after checkout.</p></div>}</div></main>;
}
