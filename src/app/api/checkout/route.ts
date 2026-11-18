import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { ZodError } from "zod";
import { authOptions } from "@/lib/auth/options";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { CheckoutError, createOrder } from "@/server/services/order-service";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (!checkRateLimit(`checkout:${ip}`, 10, 60).allowed) return NextResponse.json({ error: "Too many checkout attempts." }, { status: 429 });
  try {
    const session = await getServerSession(authOptions);
    const result = await createOrder(await request.json(), session?.user?.id);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Invalid checkout details", issues: error.flatten() }, { status: 400 });
    if (error instanceof CheckoutError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("checkout_failed", { message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Checkout could not be completed." }, { status: 500 });
  }
}
