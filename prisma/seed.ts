import { PrismaClient, ProductStatus, Role } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const seedProducts = [
  ["Gulnaar Handblock Kurta Set", "gulnaar-handblock-kurta-set", "women-ethnic", 2499, "Emerald", "/images/product-01.svg"],
  ["Meher Chanderi Anarkali", "meher-chanderi-anarkali", "women-ethnic", 2899, "Ivory", "/images/product-02.svg"],
  ["Avani Indigo Co-ord Set", "avani-indigo-coord-set", "women-ethnic", 1899, "Indigo", "/images/product-03.svg"],
  ["Noor Embroidered Saree", "noor-embroidered-saree", "women-ethnic", 2999, "Forest", "/images/product-04.svg"],
  ["Aira Linen Blend Dress", "aira-linen-blend-dress", "women-western", 1699, "Sand", "/images/product-05.svg"],
  ["Tara Pleated Blouse", "tara-pleated-blouse", "women-western", 1199, "Mocha", "/images/product-06.svg"],
  ["Ira Wide-Leg Trousers", "ira-wide-leg-trousers", "women-western", 1499, "Olive", "/images/product-07.svg"],
  ["Maya Wrap Midi Dress", "maya-wrap-midi-dress", "women-western", 1999, "Sage", "/images/product-08.svg"],
  ["Arav Tailored Cotton Shirt", "arav-tailored-cotton-shirt", "men", 1399, "Ivory", "/images/product-09.svg"],
  ["Kabir Textured Nehru Jacket", "kabir-textured-nehru-jacket", "men", 2699, "Forest", "/images/product-10.svg"],
  ["Ritvik Slim-Fit Trousers", "ritvik-slim-fit-trousers", "men", 1799, "Charcoal", "/images/product-11.svg"],
  ["Dev Handloom Kurta", "dev-handloom-kurta", "men", 1599, "Natural", "/images/product-12.svg"]
] as const;

async function main() {
  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: "women-ethnic" }, update: {}, create: { name: "Women's Ethnic", slug: "women-ethnic" } }),
    prisma.category.upsert({ where: { slug: "women-western" }, update: {}, create: { name: "Women's Western", slug: "women-western" } }),
    prisma.category.upsert({ where: { slug: "men" }, update: {}, create: { name: "Men", slug: "men" } })
  ]);
  const categoryIds = Object.fromEntries(categories.map((category) => [category.slug, category.id]));

  for (const [name, slug, categorySlug, price, colour, image] of seedProducts) {
    const product = await prisma.product.upsert({
      where: { slug },
      update: {},
      create: {
        name,
        slug,
        description: `${name} is demo catalogue content preserved from the original Vastraangan storefront. Replace this copy with approved product details before launch.`,
        status: ProductStatus.PUBLISHED,
        featured: ["gulnaar-handblock-kurta-set", "meher-chanderi-anarkali", "aira-linen-blend-dress", "kabir-textured-nehru-jacket"].includes(slug),
        categoryId: categoryIds[categorySlug]!,
        images: { create: { url: image, alt: `${name} by Vastraangan`, position: 0 } },
        variants: {
          create: ["S", "M", "L", "XL"].map((size, index) => ({
            sku: `VAS-${slug.slice(0, 4).toUpperCase()}-${size}`,
            size,
            colour,
            price,
            inventory: { create: { available: 12 + index, lowStockAt: 5 } }
          }))
        }
      }
    });
    console.log(`Seeded ${product.name}`);
  }

  await prisma.collection.upsert({
    where: { slug: "heritage-edit" },
    update: {},
    create: { name: "The Heritage Edit", slug: "heritage-edit", description: "A clearly labelled demo collection." }
  });

  await prisma.storeSettings.upsert({
    where: { id: "primary" },
    update: {},
    create: { contactEmail: "hello@vastraangan.in" }
  });

  const demoPassword = process.env.DEMO_ADMIN_PASSWORD ?? "VastraanganDemo!2026";
  await prisma.user.upsert({
    where: { email: "admin@vastraangan.demo" },
    update: {
      name: "Demo Administrator",
      passwordHash: await hash(demoPassword, 12),
      role: Role.SUPER_ADMIN,
      isActive: true
    },
    create: {
      name: "Demo Administrator",
      email: "admin@vastraangan.demo",
      passwordHash: await hash(demoPassword, 12),
      role: Role.SUPER_ADMIN
    }
  });
  console.log("Seeded demo admin. Change or remove it before production.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());
