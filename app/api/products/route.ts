import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const [products, categories] = await Promise.all([
      prisma.product.findMany({
        where: { isActive: true },
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.category.findMany({
        include: {
          products: {
            where: { isActive: true },
            select: { id: true },
          },
        },
        orderBy: { name: 'asc' },
      }),
    ]);

    return NextResponse.json({
      products: products.map((p) => ({
        id: p.id,
        sku: p.sku,
        title: p.title,
        description: p.description,
        price: Number(p.price),
        stock: p.stock,
        category: p.category.name,
        imageUrl: p.imageUrl,
        isPopular: p.isPopular,
      })),
      categories: categories
        .map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          count: c.products.length,
        }))
        .filter((c) => c.count > 0),
    });
  } catch (err) {
    console.error('GET /api/products error:', err);
    return NextResponse.json({ error: 'Failed to load products.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title, sku, category, price, stock, description, imageUrl } = await req.json();
    if (!title || !price || !category) {
      return NextResponse.json(
        { error: 'Title, category, and price are required.' },
        { status: 400 }
      );
    }

    const catSlug = String(category)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-');

    const cat = await prisma.category.upsert({
      where: { slug: catSlug },
      update: {},
      create: { name: String(category).trim(), slug: catSlug },
    });

    const finalSku =
      sku?.trim() ||
      `SD-${String(title).replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const created = await prisma.product.create({
      data: {
        categoryId: cat.id,
        sku: finalSku,
        title: String(title).trim(),
        description:
          description?.trim() ||
          'Certified industrial safety equipment engineered for harsh workplace environments.',
        price: Number(price),
        stock: Number(stock) || 50,
        imageUrl:
          imageUrl?.trim() ||
          'https://thesmartdolfin.com/wp-content/uploads/2026/06/Smart-Daily-GL.webp',
        isPopular: false,
        isActive: true,
      },
      include: { category: true },
    });

    return NextResponse.json(
      {
        product: {
          id: created.id,
          sku: created.sku,
          title: created.title,
          description: created.description,
          price: Number(created.price),
          stock: created.stock,
          category: created.category.name,
          imageUrl: created.imageUrl,
          isPopular: created.isPopular,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/products error:', err);
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, title, price, stock, category, description, imageUrl } = await req.json();
    if (!id) {
      return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
    }

    let categoryId: string | undefined;
    if (category) {
      const catSlug = String(category)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-');
      const cat = await prisma.category.upsert({
        where: { slug: catSlug },
        update: {},
        create: { name: String(category).trim(), slug: catSlug },
      });
      categoryId = cat.id;
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        ...(title !== undefined ? { title: String(title).trim() } : {}),
        ...(price !== undefined ? { price: Number(price) } : {}),
        ...(stock !== undefined ? { stock: Number(stock) } : {}),
        ...(description !== undefined ? { description: String(description).trim() } : {}),
        ...(imageUrl !== undefined ? { imageUrl: String(imageUrl).trim() } : {}),
        ...(categoryId ? { categoryId } : {}),
      },
      include: { category: true },
    });

    return NextResponse.json({
      product: {
        id: updated.id,
        sku: updated.sku,
        title: updated.title,
        description: updated.description,
        price: Number(updated.price),
        stock: updated.stock,
        category: updated.category.name,
        imageUrl: updated.imageUrl,
        isPopular: updated.isPopular,
      },
    });
  } catch (err) {
    console.error('PATCH /api/products error:', err);
    return NextResponse.json({ error: 'Failed to update product.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = new URL(req.url).searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
    }
    await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/products error:', err);
    return NextResponse.json({ error: 'Failed to delete product.' }, { status: 500 });
  }
}
