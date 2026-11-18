import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { canManageProducts } from "@/lib/auth/permissions";
import { prisma } from "@/lib/db/prisma";
import { productSchema } from "@/lib/validations/product";

type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: Context) {
  const session = await getServerSession(authOptions);
  if (!canManageProducts(session?.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = productSchema.partial().safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid product", issues: parsed.error.flatten() }, { status: 400 });
  const { id } = await context.params;
  return NextResponse.json(await prisma.product.update({ where: { id }, data: parsed.data }));
}

export async function DELETE(_: Request, context: Context) {
  const session = await getServerSession(authOptions);
  if (!canManageProducts(session?.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id } = await context.params;
  await prisma.product.update({ where: { id }, data: { status: "ARCHIVED" } });
  return new NextResponse(null, { status: 204 });
}
