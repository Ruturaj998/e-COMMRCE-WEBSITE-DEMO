import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (!checkRateLimit(`track:${ip}`, 10, 60).allowed) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "Order tracking requires a configured database." }, { status: 503 });
  const parsed = z.object({ orderNumber: z.string().min(5), email: z.string().email() }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid details" }, { status: 400 });
  const order = await prisma.order.findFirst({ where: { orderNumber: parsed.data.orderNumber, email: parsed.data.email }, select: { orderNumber: true, status: true, fulfilmentStatus: true, shipment: { select: { status: true, trackingReference: true, courierName: true } } } });
  return order ? NextResponse.json(order) : NextResponse.json({ error: "Order not found" }, { status: 404 });
}
