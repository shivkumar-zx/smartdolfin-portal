import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const companies = await prisma.company.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        users: {
          where: { role: 'EMPLOYEE' },
          select: { id: true },
        },
        orders: {
          where: {
            status: { in: ['APPROVED', 'PROCESSING', 'DISPATCHED', 'COMPLETED'] },
          },
          select: { totalAmount: true },
        },
      },
    });

    const formatted = companies.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      contactEmail: c.contactEmail,
      adminName: c.adminName,
      allowedDomain: c.allowedDomain,
      initialPassword: '',
      employeeCount: c.users.length,
      totalSpend: c.orders.reduce((sum, o) => sum + Number(o.totalAmount), 0),
      status: c.isActive ? 'ACTIVE' : 'SUSPENDED',
      createdAt: c.createdAt.toISOString(),
    }));

    return NextResponse.json({ companies: formatted });
  } catch (err) {
    console.error('GET /api/companies error:', err);
    return NextResponse.json({ error: 'Failed to load companies.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, adminName, contactEmail, password, allowedDomain } = await req.json();
    if (!name || !adminName || !contactEmail || !password) {
      return NextResponse.json(
        { error: 'Company name, HR name, email, and password are required.' },
        { status: 400 }
      );
    }

    const emailNormalized = String(contactEmail).trim().toLowerCase();
    const existingUser = await prisma.user.findUnique({ where: { email: emailNormalized } });
    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const baseSlug = String(name)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = `${baseSlug || 'company'}-${Math.floor(100 + Math.random() * 900)}`;
    const domain =
      allowedDomain?.trim() ||
      (emailNormalized.includes('@') ? '@' + emailNormalized.split('@')[1] : '@company.com');

    const passwordHash = await bcrypt.hash(String(password).trim(), 10);

    const company = await prisma.$transaction(async (tx) => {
      const createdCompany = await tx.company.create({
        data: {
          name: String(name).trim(),
          slug,
          contactEmail: emailNormalized,
          adminName: String(adminName).trim(),
          allowedDomain: domain,
          isActive: true,
        },
      });

      await tx.user.create({
        data: {
          companyId: createdCompany.id,
          name: String(adminName).trim(),
          email: emailNormalized,
          passwordHash,
          role: 'COMPANY_ADMIN',
          department: 'Corporate HR & Administration',
          isActive: true,
        },
      });

      return createdCompany;
    });

    return NextResponse.json(
      {
        company: {
          id: company.id,
          name: company.name,
          slug: company.slug,
          contactEmail: company.contactEmail,
          adminName: company.adminName,
          allowedDomain: company.allowedDomain,
          initialPassword: '',
          employeeCount: 0,
          totalSpend: 0,
          status: 'ACTIVE',
          createdAt: company.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/companies error:', err);
    return NextResponse.json({ error: 'Failed to create company account.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = new URL(req.url).searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Company id is required.' }, { status: 400 });
    }
    await prisma.company.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/companies error:', err);
    return NextResponse.json({ error: 'Failed to delete company.' }, { status: 500 });
  }
}
