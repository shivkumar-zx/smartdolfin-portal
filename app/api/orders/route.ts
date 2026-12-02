import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendApprovalEmail, sendFulfillmentAlertEmail } from '@/lib/email';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const companyId = searchParams.get('companyId');
    const userId = searchParams.get('userId');

    const orders = await prisma.order.findMany({
      where: {
        ...(companyId ? { companyId } : {}),
        ...(userId ? { userId } : {}),
      },
      include: {
        company: { select: { name: true } },
        user: { select: { name: true, email: true, department: true } },
        items: {
          include: {
            product: { select: { title: true, imageUrl: true } },
          },
        },
        approval: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    const formatted = orders.map((o) => ({
      id: o.orderCode,
      dbId: o.id,
      companyId: o.companyId,
      companyName: o.company.name,
      userId: o.userId,
      userName: o.user.name,
      userEmail: o.user.email,
      userDepartment: o.user.department || 'General',
      totalAmount: Number(o.totalAmount),
      status: o.status,
      notes: o.notes || undefined,
      createdAt: o.createdAt.toISOString(),
      approvedAt: o.approval?.createdAt.toISOString(),
      rejectionReason: o.approval?.reason || undefined,
      items: o.items.map((item) => ({
        productId: item.productId,
        productTitle: item.product.title,
        quantity: item.quantity,
        unitPrice: Number(item.unitPrice),
        imageUrl: item.product.imageUrl,
      })),
    }));

    return NextResponse.json({ orders: formatted });
  } catch (err) {
    console.error('GET /api/orders error:', err);
    return NextResponse.json({ error: 'Failed to load orders.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId, companyId, items, notes } = await req.json();
    if (!userId || !companyId || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'userId, companyId, and at least one item are required.' },
        { status: 400 }
      );
    }

    const totalAmount = items.reduce(
      (sum: number, item: { unitPrice: number; quantity: number }) =>
        sum + Number(item.unitPrice) * Number(item.quantity),
      0
    );

    const orderCode = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const created = await prisma.order.create({
      data: {
        orderCode,
        companyId,
        userId,
        totalAmount,
        status: 'PENDING_APPROVAL',
        notes: notes?.trim() || null,
        items: {
          create: items.map((item: { productId: string; quantity: number; unitPrice: number }) => ({
            productId: item.productId,
            quantity: Number(item.quantity),
            unitPrice: Number(item.unitPrice),
          })),
        },
      },
      include: {
        company: { select: { name: true, contactEmail: true } },
        user: { select: { name: true, email: true } },
        items: { include: { product: { select: { title: true } } } },
      },
    });

    // Dispatch 1-click approval email to Company HR (non-blocking)
    sendApprovalEmail({
      orderCode: created.orderCode,
      companyId: created.companyId,
      companyName: created.company.name,
      employeeName: created.user.name,
      employeeEmail: created.user.email,
      totalAmount: Number(created.totalAmount),
      hrEmail: created.company.contactEmail,
      notes: created.notes || undefined,
      items: created.items.map((i) => ({
        title: i.product.title,
        quantity: i.quantity,
        unitPrice: Number(i.unitPrice),
      })),
    }).catch(console.error);

    return NextResponse.json(
      {
        order: {
          id: created.orderCode,
          dbId: created.id,
          status: created.status,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/orders error:', err);
    return NextResponse.json({ error: 'Failed to submit requisition.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { orderCode, status, adminEmail, reason } = await req.json();
    if (!orderCode || !status) {
      return NextResponse.json({ error: 'orderCode and status are required.' }, { status: 400 });
    }

    const existing = await prisma.order.findUnique({
      where: { orderCode },
      include: {
        items: true,
        company: { select: { name: true, contactEmail: true } },
        user: { select: { name: true } },
      },
    });
    if (!existing) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      const ord = await tx.order.update({
        where: { id: existing.id },
        data: { status },
      });

      // Auto-deduct inventory stock when transitioning into DISPATCHED
      if (status === 'DISPATCHED' && existing.status !== 'DISPATCHED') {
        for (const item of existing.items) {
          const prod = await tx.product.findUnique({
            where: { id: item.productId },
            select: { stock: true },
          });
          if (prod) {
            const nextStock = Math.max(0, prod.stock - item.quantity);
            await tx.product.update({
              where: { id: item.productId },
              data: { stock: nextStock },
            });
          }
        }
      }

      if (status === 'APPROVED' || status === 'REJECTED') {
        await tx.approvalLog.upsert({
          where: { orderId: existing.id },
          update: {
            action: status,
            adminEmail: adminEmail || 'hr@company.com',
            reason: reason || null,
          },
          create: {
            orderId: existing.id,
            action: status,
            adminEmail: adminEmail || 'hr@company.com',
            reason: reason || null,
          },
        });
      }

      return ord;
    });

    if (status === 'APPROVED') {
      sendFulfillmentAlertEmail({
        orderCode: existing.orderCode,
        companyName: existing.company.name,
        employeeName: existing.user.name,
        totalAmount: Number(existing.totalAmount),
        approvedBy: adminEmail || existing.company.contactEmail,
      }).catch(console.error);
    }

    return NextResponse.json({ order: { id: updated.orderCode, status: updated.status } });
  } catch (err) {
    console.error('PATCH /api/orders error:', err);
    return NextResponse.json({ error: 'Failed to update order.' }, { status: 500 });
  }
}
