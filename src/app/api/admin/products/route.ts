import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { canManageProducts } from "@/lib/auth/permissions";
import { prisma } from "@/lib/db/prisma";
import { productAdminSchema } from "@/lib/validations/product";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!canManageProducts(session?.user.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = productAdminSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid product", issues: parsed.error.flatten() }, { status: 400 });
  const { sku, size, colour, price, stock, imageUrl, ...product } = parsed.data;
  const created = await prisma.product.create({
    data: {
      ...product,
      images: { create: { url: imageUrl, alt: product.name, position: 0 } },
      variants: { create: { sku, size, colour, price, inventory: { create: { available: stock } } } }
    }
  });
  return NextResponse.json(created, { status: 201 });
}
