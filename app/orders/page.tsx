'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  Package,
  ShoppingBag,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { Order, UserSession } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';
import { getActiveUser } from '@/lib/portal-store';

export default function EmployeeOrdersPage() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const user = getActiveUser();
    setCurrentUser(user);
    if (user) {
      fetch(`/api/orders?userId=${encodeURIComponent(user.id)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.orders) setOrders(data.orders);
        })
        .catch(console.error);
    }
  }, []);

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-lg font-extrabold text-slate-900">Sign In Required</h2>
        <p className="text-xs text-slate-500">
          Please sign in to view your submitted product requisitions and order history.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const pendingCount = orders.filter((o) => o.status === 'PENDING_APPROVAL').length;
  const approvedCount = orders.filter(
    (o) =>
      o.status === 'APPROVED' ||
      o.status === 'PROCESSING' ||
      o.status === 'DISPATCHED' ||
      o.status === 'COMPLETED'
  ).length;

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'PENDING_APPROVAL':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" />
            Pending HR Approval
          </span>
        );
      case 'APPROVED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approved by HR
          </span>
        );
      case 'PROCESSING':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800">
            <Package className="w-3.5 h-3.5" />
            Processing at Smart Dolfin
          </span>
        );
      case 'DISPATCHED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">
            <Truck className="w-3.5 h-3.5" />
            Dispatched / In Transit
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Delivered
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-100 text-red-800">
            <XCircle className="w-3.5 h-3.5" />
            Rejected by HR
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-sky-200">
            <ClipboardList className="w-3.5 h-3.5" />
            <span>{currentUser.companyName || 'Employee Portal'} • Order History</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            My Requisition History
          </h1>
          <p className="text-xs text-slate-500">
            Track every product you have requested, its quantity, and live HR & fulfillment status.
          </p>
        </div>

        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Browse Catalog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total Requests Placed</p>
          <h3 className="text-2xl font-black text-slate-900 mt-2">{orders.length}</h3>
          <p className="text-[11px] text-slate-400 mt-1">All-time submissions</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Awaiting HR Approval</p>
          <h3 className="text-2xl font-black text-amber-600 mt-2">{pendingCount}</h3>
          <p className="text-[11px] text-amber-700 bg-amber-50 font-bold px-2 py-0.5 rounded-md w-fit mt-1">
            Pending Review
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Approved & Fulfilled</p>
          <h3 className="text-2xl font-black text-emerald-600 mt-2">{approvedCount}</h3>
          <p className="text-[11px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded-md w-fit mt-1">
            Authorized Orders
          </p>
        </div>
      </div>

      {/* Order List */}
      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3">
          <ClipboardList className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-sm font-extrabold text-slate-900">No Order History Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            You haven’t submitted any product requests yet. Browse the catalog, add items to your cart, and submit for HR approval.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Go to Product Catalog</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-md">
                    {order.id}
                  </span>
                  {getStatusBadge(order.status)}
                  <span className="text-xs text-slate-400">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-400 font-medium block">Order Total</span>
                  <span className="text-lg font-black text-slate-900">
                    {formatINR(order.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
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
                        Qty: <strong className="text-slate-900">{item.quantity}</strong> ×{' '}
                        {formatINR(item.unitPrice)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {order.notes && (
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  <strong className="font-bold">Your Note: </strong>
                  <span>{order.notes}</span>
                </div>
              )}

              {order.status === 'REJECTED' && order.rejectionReason && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  <strong className="font-bold">HR Rejection Reason: </strong>
                  <span>{order.rejectionReason}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
