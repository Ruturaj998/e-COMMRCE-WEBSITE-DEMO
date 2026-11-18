import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { OrderStatus } from "@prisma/client";
import { z } from "zod";
import { authOptions } from "@/lib/auth/options";
import { canAccessAdmin } from "@/lib/auth/permissions";
import { prisma } from "@/lib/db/prisma";
import { canTransitionOrder } from "@/features/orders/status";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!canAccessAdmin(session?.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = z.object({ status: z.nativeEnum(OrderStatus), trackingReference: z.string().max(100).optional() }).safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const { id } = await params;
  const order = await prisma.order.findUnique({ where: { id } });
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  if (!canTransitionOrder(order.status, parsed.data.status)) return NextResponse.json({ error: "Invalid order status transition" }, { status: 409 });
  const updated = await prisma.order.update({ where: { id }, data: { status: parsed.data.status, shipment: parsed.data.trackingReference ? { update: { trackingReference: parsed.data.trackingReference } } : undefined } });
  return NextResponse.json(updated);
}
