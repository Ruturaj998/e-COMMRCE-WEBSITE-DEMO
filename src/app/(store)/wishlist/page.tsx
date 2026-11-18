import { WishlistView } from "@/components/storefront/wishlist-view";
import { getProducts } from "@/server/repositories/catalog-repository";
export default async function WishlistPage() { return <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8"><h1 className="text-4xl">Your wishlist</h1><p className="mt-2 text-black/55">Saved on this device in demo mode.</p><div className="mt-10"><WishlistView products={await getProducts()} /></div></section>; }
