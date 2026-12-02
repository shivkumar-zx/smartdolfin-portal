'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Building2,
  Check,
  X,
  TrendingUp,
  User,
  Lock,
  RefreshCw,
} from 'lucide-react';
import { Order, UserSession } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';
import { getActiveUser } from '@/lib/portal-store';
import DashboardCharts from '@/components/DashboardCharts';

export default function ApprovalsPage() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');
  const [rejectionModalOrder, setRejectionModalOrder] = useState<Order | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadOrders = useCallback(async (user: UserSession | null) => {
    if (!user) return;
    setIsRefreshing(true);
    try {
      const url = user.companyId
        ? `/api/orders?companyId=${encodeURIComponent(user.companyId)}`
        : '/api/orders';
      const res = await fetch(url);
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const user = getActiveUser();
    setCurrentUser(user);
    loadOrders(user);
    const timer = setInterval(() => loadOrders(user), 15000);
    return () => clearInterval(timer);
  }, [loadOrders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApprove = async (orderId: string) => {
    const res = await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderCode: orderId,
        status: 'APPROVED',
        adminEmail: currentUser?.email,
      }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((ord) =>
          ord.id === orderId
            ? { ...ord, status: 'APPROVED' as const, approvedAt: new Date().toISOString() }
            : ord
        )
      );
      showToast(`Order #${orderId} approved successfully and routed to Smart Dolfin!`);
    }
  };

  const handleConfirmReject = async () => {
    if (!rejectionModalOrder) return;
    const reasonText = rejectionReason || 'Budget limit reached';
    const res = await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderCode: rejectionModalOrder.id,
        status: 'REJECTED',
        adminEmail: currentUser?.email,
        reason: reasonText,
      }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((ord) =>
          ord.id === rejectionModalOrder.id
            ? { ...ord, status: 'REJECTED' as const, rejectionReason: reasonText }
            : ord
        )
      );
      showToast(`Order #${rejectionModalOrder.id} has been rejected.`);
    }
    setRejectionModalOrder(null);
    setRejectionReason('');
  };

  if (!currentUser || (currentUser.role !== 'COMPANY_ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-lg font-extrabold text-slate-900">Company HR Access Required</h2>
        <p className="text-xs text-slate-500">
          Please sign in with your Company Admin (HR / Owner) account to review and approve employee orders.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const pendingOrders = orders.filter((o) => o.status === 'PENDING_APPROVAL');
  const historyOrders = orders.filter((o) => o.status !== 'PENDING_APPROVAL');

  const totalCompanySpend = orders
    .filter(
      (o) =>
        o.status === 'APPROVED' ||
        o.status === 'PROCESSING' ||
        o.status === 'DISPATCHED' ||
        o.status === 'COMPLETED'
    )
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-8">
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 flex items-center gap-2 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-emerald-200">
            <Building2 className="w-3.5 h-3.5" />
            <span>{currentUser.companyName || 'Company HR'} • Approval Desk</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            HR Dashboard & Approvals
          </h1>
          <p className="text-xs text-slate-500">
            Review and approve your employees’ orders. Approved orders are sent directly to Smart Dolfin for delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => loadOrders(currentUser)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-sky-600' : ''}`} />
            <span>Refresh</span>
          </button>

          <Link
            href="/company/employees"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            <span>Manage Employees</span>
          </Link>

          <div className="flex bg-slate-200/80 p-1 rounded-xl w-fit">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'pending'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>Waiting for Approval</span>
              <span className="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.2 rounded-full">
                {pendingOrders.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Past Orders</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Waiting for Approval</p>
          <div className="flex items-baseline justify-between mt-2">
            <h3 className="text-2xl font-black text-amber-600">{pendingOrders.length}</h3>
            <span className="text-[11px] text-amber-700 bg-amber-50 font-bold px-2 py-0.5 rounded-md">
              Requires Action
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Approved Spend</p>
          <div className="flex items-baseline justify-between mt-2">
            <h3 className="text-2xl font-black text-slate-900">{formatINR(totalCompanySpend)}</h3>
            <span className="text-[11px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>Active</span>
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Company Isolation</p>
          <div className="flex items-baseline justify-between mt-2">
            <h3 className="text-sm font-bold text-slate-900 truncate">
              {currentUser.companyName || 'Scoped'}
            </h3>
            <span className="text-[11px] text-sky-700 bg-sky-50 font-bold px-2 py-0.5 rounded-md">
              Private
            </span>
          </div>
        </div>
      </div>

      {/* Visual Analytics Graphs */}
      <DashboardCharts
        orders={orders}
        groupBy="department"
        titleLeft="Spend by Department"
      />

      {/* Main Content */}
      {activeTab === 'pending' ? (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-800">
            Awaiting Your Approval ({pendingOrders.length})
          </h2>

          {pendingOrders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="text-sm font-bold text-slate-900">No pending requests</h3>
              <p className="text-xs text-slate-500">
                When your employees submit product requests from the catalog, they will appear here for approval.
              </p>
            </div>
          ) : (
            pendingOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-amber-200/80 shadow-xs hover:shadow-md transition-shadow p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-md">
                      {order.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{order.userName}</span>
                        <span className="text-[11px] text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded">
                          {order.userDepartment}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400">{order.userEmail}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-medium block">Total Value</span>
                    <span className="text-lg font-black text-slate-900">
                      {formatINR(order.totalAmount)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-700">Requested Items:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.productTitle}
                          className="w-12 h-12 rounded-lg object-cover bg-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs text-slate-800 truncate">
                            {item.productTitle}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Qty: <strong className="text-slate-800">{item.quantity}</strong> ×{' '}
                            {formatINR(item.unitPrice)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {order.notes && (
                  <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-900">
                    <strong className="font-bold">Employee Note: </strong>
                    <span>{order.notes}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                  <button
                    onClick={() => setRejectionModalOrder(order)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 font-bold text-xs transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject Request</span>
                  </button>

                  <button
                    onClick={() => handleApprove(order.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve & Route to Smart Dolfin</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-800">
            Historical Decisions ({historyOrders.length})
          </h2>
          {historyOrders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 text-xs text-slate-500">
              No approved or rejected orders yet.
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Employee</th>
                      <th className="py-3 px-4">Items</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Decision Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {historyOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-50/50">
                        <td className="py-3 px-4 font-mono font-bold text-slate-900">{ord.id}</td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-slate-900">{ord.userName}</p>
                          <p className="text-[10px] text-slate-400">{ord.userDepartment}</p>
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {ord.items.map((i) => `${i.productTitle} (${i.quantity})`).join(', ')}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {formatINR(ord.totalAmount)}
                        </td>
                        <td className="py-3 px-4">
                          {ord.status === 'APPROVED' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                              <Check className="w-3 h-3" /> Approved
                            </span>
                          ) : ord.status === 'DISPATCHED' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800">
                              Dispatched
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800">
                              <X className="w-3 h-3" /> Rejected
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-400 text-[11px]">
                          {ord.approvedAt ? new Date(ord.approvedAt).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {rejectionModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900">
                Reject Order #{rejectionModalOrder.id}
              </h3>
              <button
                onClick={() => setRejectionModalOrder(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Provide an optional reason for rejecting this requisition.
            </p>

            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Budget limit exceeded for this quarter."
              className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRejectionModalOrder(null)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-1.5 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-sm"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
