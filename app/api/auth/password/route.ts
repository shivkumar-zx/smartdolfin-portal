import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Super Admin resetting a Company Admin's password
    if (body.adminReset && body.companyId && body.newPassword) {
      const companyAdmin = await prisma.user.findFirst({
        where: {
          companyId: String(body.companyId),
          role: 'COMPANY_ADMIN',
        },
      });

      if (!companyAdmin) {
        return NextResponse.json(
          { error: 'Company Admin account not found for this company.' },
          { status: 404 }
        );
      }

      const newHash = await bcrypt.hash(String(body.newPassword).trim(), 10);
      await prisma.user.update({
        where: { id: companyAdmin.id },
        data: { passwordHash: newHash },
      });

      return NextResponse.json({
        ok: true,
        adminEmail: companyAdmin.email,
      });
    }

    // Logged-in user changing their own password
    const { userId, currentPassword, newPassword } = body;
    if (!userId || !currentPassword || !newPassword) {
      return NextResponse.json(
        { error: 'Current password and new password are required.' },
        { status: 400 }
      );
    }

    if (String(newPassword).trim().length < 6) {
      return NextResponse.json(
        { error: 'New password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({ where: { id: String(userId) } });
    if (!user) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    const valid = await bcrypt.compare(String(currentPassword).trim(), user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: 'Current password is incorrect.' },
        { status: 401 }
      );
    }

    const newHash = await bcrypt.hash(String(newPassword).trim(), 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('POST /api/auth/password error:', err);
    return NextResponse.json({ error: 'Failed to update password.' }, { status: 500 });
  }
}
