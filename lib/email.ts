import crypto from 'crypto';
import { formatINR, getPortalLoginUrl } from './utils';

const SECRET_KEY = process.env.APPROVAL_SECRET_KEY || 'hmac-approval-secret-key-smartdolfin';

export function generateApprovalToken(orderCode: string, companyId: string): string {
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = `${orderCode}:${companyId}:${expiresAt}`;
  const hmac = crypto.createHmac('sha256', SECRET_KEY).update(payload).digest('hex');
  return Buffer.from(`${payload}:${hmac}`).toString('base64url');
}

export function verifyApprovalToken(token: string): {
  isValid: boolean;
  orderCode?: string;
  companyId?: string;
} {
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf-8');
    const [orderCode, companyId, expiresAt, signature] = decoded.split(':');
    if (!orderCode || !companyId || !expiresAt || !signature) {
      return { isValid: false };
    }
    if (Date.now() > Number(expiresAt)) {
      return { isValid: false };
    }
    const expectedHmac = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(`${orderCode}:${companyId}:${expiresAt}`)
      .digest('hex');
    if (signature !== expectedHmac) {
      return { isValid: false };
    }
    return { isValid: true, orderCode, companyId };
  } catch {
    return { isValid: false };
  }
}

export async function sendApprovalEmail(params: {
  orderCode: string;
  companyId: string;
  companyName: string;
  employeeName: string;
  employeeEmail: string;
  totalAmount: number;
  hrEmail: string;
  notes?: string;
  items: { title: string; quantity: number; unitPrice: number }[];
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 're_123456789') {
    console.log(
      `[Email Skipped] RESEND_API_KEY not configured. Approval email for #${params.orderCode} would go to ${params.hrEmail} (backup: shivkumar@zerodesigns.in).`
    );
    return { sent: false, reason: 'RESEND_API_KEY not configured' };
  }

  const baseUrl = getPortalLoginUrl().replace(/\/login$/, '');
  const token = generateApprovalToken(params.orderCode, params.companyId);
  const approveUrl = `${baseUrl}/api/approvals?action=approve&orderId=${encodeURIComponent(params.orderCode)}&token=${encodeURIComponent(token)}`;
  const rejectUrl = `${baseUrl}/api/approvals?action=reject&orderId=${encodeURIComponent(params.orderCode)}&token=${encodeURIComponent(token)}`;

  const itemsHtml = params.items
    .map(
      (i) =>
        `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${i.title}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:center;">${i.quantity}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatINR(i.unitPrice * i.quantity)}</td></tr>`
    )
    .join('');

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
      <h2 style="color:#0b192c;margin-top:0;">New Requisition Awaiting Approval (#${params.orderCode})</h2>
      <p style="color:#475569;font-size:14px;">
        <strong>${params.employeeName}</strong> (${params.employeeEmail}) from <strong>${params.companyName}</strong> has submitted a product request.
      </p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin:16px 0;">
        <thead>
          <tr style="background:#f8fafc;text-align:left;">
            <th style="padding:8px;">Product</th>
            <th style="padding:8px;text-align:center;">Qty</th>
            <th style="padding:8px;text-align:right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>
      <p style="font-size:15px;font-weight:bold;text-align:right;">Total: ${formatINR(params.totalAmount)}</p>
      ${params.notes ? `<p style="background:#fffbeb;padding:10px;border-radius:8px;font-size:13px;"><strong>Note:</strong> ${params.notes}</p>` : ''}
      <div style="margin-top:24px;text-align:center;">
        <a href="${approveUrl}" style="display:inline-block;padding:12px 24px;background:#059669;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;margin-right:12px;">Approve Order</a>
        <a href="${rejectUrl}" style="display:inline-block;padding:12px 24px;background:#dc2626;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">Reject Order</a>
      </div>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || 'Smart Dolfin Portal <onboarding@resend.dev>',
        to: [params.hrEmail || 'shivkumar@zerodesigns.in'],
        subject: `[Approval Needed] ${params.companyName} - Order #${params.orderCode} (${formatINR(params.totalAmount)})`,
        html,
      }),
    });
    return { sent: res.ok };
  } catch (err) {
    console.error('Resend email error:', err);
    return { sent: false };
  }
}

export async function sendFulfillmentAlertEmail(params: {
  orderCode: string;
  companyName: string;
  employeeName: string;
  totalAmount: number;
  approvedBy: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.SUPER_ADMIN_ALERT_EMAIL || 'shivkumar@zerodesigns.in';

  if (!apiKey || apiKey === 're_123456789') {
    console.log(
      `[Email Skipped] RESEND_API_KEY not configured. Fulfillment alert for #${params.orderCode} would go to ${adminEmail}.`
    );
    return { sent: false, reason: 'RESEND_API_KEY not configured' };
  }

  const fulfillmentUrl = `${getPortalLoginUrl().replace(/\/login$/, '')}/admin/orders`;
  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
      <h2 style="color:#059669;margin-top:0;">Order Approved & Ready for Fulfillment (#${params.orderCode})</h2>
      <p style="color:#475569;font-size:14px;">
        <strong>${params.companyName}</strong> (HR: ${params.approvedBy}) has approved an order for <strong>${params.employeeName}</strong>.
      </p>
      <p style="font-size:16px;font-weight:bold;color:#0f172a;">Order Total: ${formatINR(params.totalAmount)}</p>
      <div style="margin-top:24px;">
        <a href="${fulfillmentUrl}" style="display:inline-block;padding:12px 24px;background:#0284c7;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:bold;">Open Fulfillment Desk</a>
      </div>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || 'Smart Dolfin Portal <onboarding@resend.dev>',
        to: [adminEmail],
        subject: `[Ready for Dispatch] ${params.companyName} - Order #${params.orderCode} (${formatINR(params.totalAmount)})`,
        html,
      }),
    });
    return { sent: res.ok };
  } catch (err) {
    console.error('Resend fulfillment alert error:', err);
    return { sent: false };
  }
}
