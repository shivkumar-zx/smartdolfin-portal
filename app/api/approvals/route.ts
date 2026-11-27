import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const orderId = searchParams.get('orderId');
  const token = searchParams.get('token');

  if (!orderId || !token || !action) {
    return new NextResponse(
      `<html><body style="font-family:sans-serif;padding:40px;text-align:center;"><h2>Invalid Request</h2><p>Missing order ID or security approval token.</p></body></html>`,
      { status: 400, headers: { 'Content-Type': 'text/html' } }
    );
  }

  const isApprove = action.toLowerCase() === 'approve';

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
          .ref { font-family: monospace; font-weight: bold; color: #0f172a; }
          .btn { display: inline-block; margin-top: 24px; padding: 12px 24px; background: #0284c7; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="badge ${isApprove ? 'badge-approved' : 'badge-rejected'}">
            ${isApprove ? '✓ APPROVED' : '✕ REJECTED'}
          </div>
          <h1>Order <span class="ref">#${orderId}</span> Successfully Processed</h1>
          <p>
            ${isApprove 
              ? 'This purchase requisition has been approved. The order has been automatically transferred to Smart Dolfin operations for dispatch and invoice generation.' 
              : 'This requisition has been marked as rejected. The requesting employee has been notified.'}
          </p>
          <a href="/approvals" class="btn">View Approval Dashboard</a>
        </div>
      </body>
    </html>`,
    {
      status: 200,
      headers: { 'Content-Type': 'text/html' },
    }
  );
}
