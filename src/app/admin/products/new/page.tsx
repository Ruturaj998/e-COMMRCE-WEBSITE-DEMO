import { prisma } from "@/lib/db/prisma";
import { ProductForm } from "@/components/admin/product-form";
export default async function NewProductPage() { const categories = process.env.DATABASE_URL ? await prisma.category.findMany({ orderBy: { name: "asc" } }) : []; return <main className="p-4 lg:p-8"><p className="text-sm text-black/50">Dashboard / Products / New</p><h1 className="mt-2 text-3xl">Add product</h1><ProductForm categories={categories} /></main>; }
