import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: String(email).trim().toLowerCase() },
      include: { company: true },
    });

    if (!user) {
      return NextResponse.json(
        {
          error:
            'No account found with this email. Ask your Company HR or Smart Dolfin Admin to create your account.',
        },
        { status: 401 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: 'Your account has been deactivated. Please contact your Company HR.' },
        { status: 403 }
      );
    }

    if (user.company && !user.company.isActive) {
      return NextResponse.json(
        { error: 'Your company portal is currently suspended. Contact Smart Dolfin.' },
        { status: 403 }
      );
    }

    const valid = await bcrypt.compare(String(password).trim(), user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        companyId: user.companyId || undefined,
        companyName: user.company?.name || undefined,
        department: user.department || undefined,
        employeeBadgeId: user.employeeBadgeId || undefined,
        status: user.isActive ? 'ACTIVE' : 'DEACTIVATED',
      },
    });
  } catch (err) {
    console.error('Login API error:', err);
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 500 });
  }
}
