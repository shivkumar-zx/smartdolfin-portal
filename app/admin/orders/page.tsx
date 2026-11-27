'use client';

import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Filter, 
  Building2, 
  ChevronRight,
  TrendingUp,
  Download
} from 'lucide-react';
import { INITIAL_ORDERS, INITIAL_COMPANIES, Order } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';

export default function SuperAdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [selectedCompany, setSelectedCompany] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId ? { ...ord, status: newStatus } : ord
      )
    );
  };

  const filteredOrders = orders.filter((o) => {
    const matchComp = selectedCompany === 'all' || o.companyId === selectedCompany;
    const matchStatus = selectedStatus === 'all' || o.status === selectedStatus;
    return matchComp && matchStatus;
  });

  const totalValue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingDispatch = orders.filter((o) => o.status === 'APPROVED' || o.status === 'PROCESSING').length;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-purple-200">
            <Package className="w-3.5 h-3.5" />
            <span>Smart Dolfin Operations • Super Admin</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Master Order Fulfillment Desk</h1>
          <p className="text-xs text-slate-500">
            Consolidated order pipeline across all enrolled client corporations. Update shipping status and export records.
          </p>
        </div>

        <button 
          onClick={() => alert('Exporting full B2B orders ledger as CSV...')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors shrink-0"
        >
          <Download className="w-4 h-4 text-slate-500" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Total B2B Pipeline Value</p>
          <h3 className="text-2xl font-black text-slate-900 mt-2">{formatINR(totalValue)}</h3>
          <p className="text-[11px] text-slate-400 mt-1">Across all corporate client accounts</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Ready for Dispatch</p>
          <h3 className="text-2xl font-black text-sky-600 mt-2">{pendingDispatch} Orders</h3>
          <p className="text-[11px] text-sky-700 bg-sky-50 font-bold px-2 py-0.5 rounded-md w-fit mt-1">
            HR Approved
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Active Companies</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-2">{INITIAL_COMPANIES.length} Corporations</h3>
          <p className="text-[11px] text-slate-400 mt-1">Acme, Globex, Vertex Media</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Filter By:</span>
          </div>

          <select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
          >
            <option value="all">All Corporate Clients</option>
            {INITIAL_COMPANIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
          >
            <option value="all">All Order Statuses</option>
            <option value="PENDING_APPROVAL">Pending HR Approval</option>
            <option value="APPROVED">HR Approved (Ready)</option>
            <option value="PROCESSING">Processing</option>
            <option value="DISPATCHED">Dispatched / In Transit</option>
            <option value="COMPLETED">Delivered & Closed</option>
          </select>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Showing <strong>{filteredOrders.length}</strong> orders
        </span>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Order Ref</th>
                <th className="py-3 px-4">Client Company</th>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4">Total Amount</th>
                <th className="py-3 px-4">Current Status</th>
                <th className="py-3 px-4 text-right">Fulfillment Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900">{ord.id}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      {ord.companyName}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-800">{ord.userName}</p>
                    <p className="text-[10px] text-slate-400">{ord.userEmail}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">
                    {ord.items.map((i) => `${i.productTitle} (x${i.quantity})`).join(', ')}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">
                    {formatINR(ord.totalAmount)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      ord.status === 'APPROVED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : ord.status === 'DISPATCHED'
                        ? 'bg-sky-100 text-sky-800'
                        : ord.status === 'PROCESSING'
                        ? 'bg-indigo-100 text-indigo-800'
                        : ord.status === 'PENDING_APPROVAL'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {ord.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as Order['status'])}
                      className="text-xs border border-slate-300 rounded-lg px-2 py-1 bg-white font-medium focus:ring-1 focus:ring-purple-500"
                    >
                      <option value="PENDING_APPROVAL">Pending Approval</option>
                      <option value="APPROVED">HR Approved</option>
                      <option value="PROCESSING">Mark Processing</option>
                      <option value="DISPATCHED">Mark Dispatched</option>
                      <option value="COMPLETED">Mark Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
