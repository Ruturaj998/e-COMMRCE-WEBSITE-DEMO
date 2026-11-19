import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/session-provider";
import { CartProvider } from "@/features/cart/cart-provider";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap", preload: false });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Vastraangan | Indian Fashion for Modern Wardrobes", template: "%s | Vastraangan" },
  description: "Shop women's ethnic wear, modern western styles and refined menswear from Vastraangan.",
  openGraph: { siteName: "Vastraangan", type: "website", images: [{ url: "/images/social-card.png", width: 1200, height: 630, alt: "Vastraangan Indian fashion collection" }] },
  twitter: { card: "summary_large_image", images: ["/images/social-card.png"] },
  icons: { icon: "/images/favicon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth"><body className={`${sans.variable} ${serif.variable}`}><AuthProvider><CartProvider>{children}</CartProvider></AuthProvider></body></html>;
}
