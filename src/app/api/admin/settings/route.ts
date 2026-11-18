import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth/options";
import { canManageSettings } from "@/lib/auth/permissions";
import { prisma } from "@/lib/db/prisma";
const schema = z.object({ storeName: z.string().min(2).max(100), contactEmail: z.string().email(), contactPhone: z.string().max(30), freeShippingThreshold: z.coerce.number().min(0), flatShippingRate: z.coerce.number().min(0) });
export async function PATCH(request: Request) { const session = await getServerSession(authOptions); if (!canManageSettings(session?.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 }); const parsed = schema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: "Invalid settings" }, { status: 400 }); const settings = await prisma.storeSettings.upsert({ where: { id: "primary" }, update: parsed.data, create: parsed.data }); return NextResponse.json(settings); }
