import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendFulfillmentAlertEmail, verifyApprovalToken } from '@/lib/email';

function renderHtml(badgeText: string, isApprove: boolean, title: string, message: string) {
  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <title>Smart Dolfin - Order Approval</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #0f172a; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
          .card { background: white; padding: 40px; border-radius: 16px; border: 1px solid #e2e8f0; max-width: 480px; text-align: center; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
          .badge { display: inline-block; padding: 6px 14px; border-radius: 999px; font-weight: bold; font-size: 12px; margin-bottom: 16px; }
          .badge-approved { background: #dcfce7; color: #166534; }
          .badge-rejected { background: #fee2e2; color: #991b1b; }
          h1 { margin: 0 0 10px; font-size: 22px; }
          p { color: #64748b; font-size: 14px; line-height: 1.6; }
          .btn { display: inline-block; margin-top: 24px; padding: 12px 24px; background: #0284c7; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="badge ${isApprove ? 'badge-approved' : 'badge-rejected'}">${badgeText}</div>
          <h1>${title}</h1>
          <p>${message}</p>
          <a href="/approvals" class="btn">Open Approval Dashboard</a>
        </div>
      </body>
    </html>`,
    { status: 200, headers: { 'Content-Type': 'text/html' } }
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const orderId = searchParams.get('orderId');
  const token = searchParams.get('token');

  if (!orderId || !token || !action) {
    return renderHtml('INVALID LINK', false, 'Invalid Approval Link', 'Missing order ID or security approval token.');
  }

  const verified = verifyApprovalToken(token);
  if (!verified.isValid || verified.orderCode !== orderId) {
    return renderHtml('EXPIRED / INVALID', false, 'Link Expired or Invalid', 'This 1-click approval link has expired or is invalid. Please log into the portal to review this order.');
  }

  const order = await prisma.order.findUnique({
    where: { orderCode: orderId },
    include: { company: true, user: { select: { name: true } } },
  });

  if (!order) {
    return renderHtml('NOT FOUND', false, 'Order Not Found', `Order #${orderId} could not be found.`);
  }

  if (order.status !== 'PENDING_APPROVAL') {
    return renderHtml(
      order.status,
      order.status === 'APPROVED',
      `Order #${orderId} Already Processed`,
      `This requisition is already marked as ${order.status.replace('_', ' ')}.`
    );
  }

  const isApprove = action.toLowerCase() === 'approve';
  const nextStatus = isApprove ? 'APPROVED' : 'REJECTED';

  await prisma.$transaction([
    prisma.order.update({
      where: { id: order.id },
      data: { status: nextStatus },
    }),
    prisma.approvalLog.upsert({
      where: { orderId: order.id },
      update: {
        action: nextStatus,
        adminEmail: order.company.contactEmail,
        reason: isApprove ? null : 'Rejected via 1-click email link',
      },
      create: {
        orderId: order.id,
        action: nextStatus,
        adminEmail: order.company.contactEmail,
        reason: isApprove ? null : 'Rejected via 1-click email link',
      },
    }),
  ]);

  if (isApprove) {
    sendFulfillmentAlertEmail({
      orderCode: order.orderCode,
      companyName: order.company.name,
      employeeName: order.user.name,
      totalAmount: Number(order.totalAmount),
      approvedBy: order.company.contactEmail,
    }).catch(console.error);
  }

  return renderHtml(
    isApprove ? '✓ APPROVED' : '✕ REJECTED',
    isApprove,
    `Order #${orderId} ${isApprove ? 'Approved' : 'Rejected'}`,
    isApprove
      ? 'This purchase requisition has been approved and routed to Smart Dolfin operations for fulfillment.'
      : 'This requisition has been marked as rejected.'
  );
}
