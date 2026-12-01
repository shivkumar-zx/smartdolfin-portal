import fs from 'fs';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const raw = fs.readFileSync('lib/scraped-data.json', 'utf8');
  const scraped = JSON.parse(raw);

  // 1. Seed Super Admin
  const superAdminHash = await bcrypt.hash('SmartDolfin@2026', 10);
  await prisma.user.upsert({
    where: { email: 'admin@thesmartdolfin.com' },
    update: {},
    create: {
      name: 'Smart Dolfin Super Admin',
      email: 'admin@thesmartdolfin.com',
      passwordHash: superAdminHash,
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });
  console.log('Seeded Super Admin: admin@thesmartdolfin.com');

  // 2. Seed Categories
  const categoryMap = new Map();
  for (const cat of scraped.categories) {
    if (!cat.name) continue;
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name },
      create: {
        name: cat.name,
        slug: cat.slug,
      },
    });
    categoryMap.set(cat.name, created.id);
  }
  console.log(`Seeded ${categoryMap.size} categories.`);

  // Ensure fallback category exists
  const fallbackCat = await prisma.category.upsert({
    where: { slug: 'industrial-safety' },
    update: {},
    create: { name: 'Industrial Safety', slug: 'industrial-safety' },
  });

  // 3. Seed Products
  let productCount = 0;
  for (const prod of scraped.products) {
    const categoryId = categoryMap.get(prod.category) || fallbackCat.id;
    await prisma.product.upsert({
      where: { sku: prod.sku },
      update: {
        title: prod.title,
        description: prod.description,
        price: prod.price,
        stock: prod.stock,
        imageUrl: prod.imageUrl,
        isPopular: Boolean(prod.isPopular),
        categoryId,
      },
      create: {
        sku: prod.sku,
        title: prod.title,
        description: prod.description,
        price: prod.price,
        stock: prod.stock,
        imageUrl: prod.imageUrl,
        isPopular: Boolean(prod.isPopular),
        categoryId,
        isActive: true,
      },
    });
    productCount++;
  }
  console.log(`Seeded ${productCount} real Smart Dolfin products.`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
