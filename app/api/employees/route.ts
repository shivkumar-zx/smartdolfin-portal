import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const companyId = new URL(req.url).searchParams.get('companyId');
    const employees = await prisma.user.findMany({
      where: {
        role: 'EMPLOYEE',
        ...(companyId ? { companyId } : {}),
      },
      include: { company: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = employees.map((e) => ({
      id: e.id,
      name: e.name,
      email: e.email,
      role: e.role,
      companyId: e.companyId || undefined,
      companyName: e.company?.name || undefined,
      department: e.department || 'General',
      employeeBadgeId: e.employeeBadgeId || 'EMP',
      status: e.isActive ? 'ACTIVE' : 'DEACTIVATED',
    }));

    return NextResponse.json({ employees: formatted });
  } catch (err) {
    console.error('GET /api/employees error:', err);
    return NextResponse.json({ error: 'Failed to load employees.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, department, employeeBadgeId, companyId } = await req.json();
    if (!name || !email || !password || !companyId) {
      return NextResponse.json(
        { error: 'Name, email, password, and companyId are required.' },
        { status: 400 }
      );
    }

    const emailNormalized = String(email).trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: emailNormalized } });
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(String(password).trim(), 10);
    const badge = employeeBadgeId?.trim() || `EMP-${Math.floor(100 + Math.random() * 900)}`;

    const created = await prisma.user.create({
      data: {
        companyId,
        name: String(name).trim(),
        email: emailNormalized,
        passwordHash,
        role: 'EMPLOYEE',
        department: department?.trim() || 'Operations',
        employeeBadgeId: badge,
        isActive: true,
      },
      include: { company: { select: { name: true } } },
    });

    return NextResponse.json(
      {
        employee: {
          id: created.id,
          name: created.name,
          email: created.email,
          role: created.role,
          companyId: created.companyId || undefined,
          companyName: created.company?.name || undefined,
          department: created.department || 'Operations',
          employeeBadgeId: created.employeeBadgeId || badge,
          status: 'ACTIVE',
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/employees error:', err);
    return NextResponse.json({ error: 'Failed to create employee.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, isActive } = await req.json();
    if (!id || typeof isActive !== 'boolean') {
      return NextResponse.json({ error: 'id and isActive boolean are required.' }, { status: 400 });
    }
    const updated = await prisma.user.update({
      where: { id },
      data: { isActive },
    });
    return NextResponse.json({
      id: updated.id,
      status: updated.isActive ? 'ACTIVE' : 'DEACTIVATED',
    });
  } catch (err) {
    console.error('PATCH /api/employees error:', err);
    return NextResponse.json({ error: 'Failed to update employee status.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = new URL(req.url).searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Employee id is required.' }, { status: 400 });
    }
    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/employees error:', err);
    return NextResponse.json({ error: 'Failed to delete employee.' }, { status: 500 });
  }
}
