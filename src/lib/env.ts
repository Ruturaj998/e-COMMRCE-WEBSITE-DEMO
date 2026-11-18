import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(32).optional(),
  NEXTAUTH_URL: z.string().url().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  DEMO_CHECKOUT_ENABLED: z.enum(["true", "false"]).default("true"),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional(),
  SHIPPING_PROVIDER: z.enum(["mock", "shiprocket"]).default("mock"),
  SHIPROCKET_EMAIL: z.string().email().optional().or(z.literal("")),
  SHIPROCKET_PASSWORD: z.string().optional(),
  RATE_LIMIT_WINDOW_SECONDS: z.coerce.number().int().positive().default(60),
  RATE_LIMIT_MAX_ATTEMPTS: z.coerce.number().int().positive().default(10)
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success && process.env.NODE_ENV === "production") {
  throw new Error(`Invalid environment configuration: ${parsed.error.message}`);
}

export const env = parsed.success ? parsed.data : envSchema.parse({});

export const integrationStatus = {
  database: Boolean(env.DATABASE_URL),
  authentication: Boolean(env.DATABASE_URL && env.NEXTAUTH_SECRET),
  razorpay: Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET && env.RAZORPAY_WEBHOOK_SECRET),
  shipping: env.SHIPPING_PROVIDER !== "mock" && Boolean(env.SHIPROCKET_EMAIL && env.SHIPROCKET_PASSWORD)
};
