'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Building2,
  Package,
  Truck,
  RefreshCw,
  ArrowRight,
  Lock,
  TrendingUp,
} from 'lucide-react';
import { Company, Order, Product, UserSession } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';
import { getActiveUser } from '@/lib/portal-store';
import DashboardCharts from '@/components/DashboardCharts';

export default function SuperAdminDashboardPage() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadDashboard = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const [ordersRes, companiesRes, productsRes] = await Promise.all([
        fetch('/api/orders').then((r) => r.json()),
        fetch('/api/companies').then((r) => r.json()),
        fetch('/api/products').then((r) => r.json()),
      ]);
      if (ordersRes.orders) setOrders(ordersRes.orders);
      if (companiesRes.companies) setCompanies(companiesRes.companies);
      if (productsRes.products) setProducts(productsRes.products);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    setCurrentUser(getActiveUser());
    loadDashboard();
    const timer = setInterval(loadDashboard, 15000);
    return () => clearInterval(timer);
  }, [loadDashboard]);

  if (currentUser && currentUser.role !== 'SUPER_ADMIN') {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-lg font-extrabold text-slate-900">Super Admin Access Only</h2>
        <p className="text-xs text-slate-500">
          Please sign in with the Smart Dolfin Master Admin account.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const readyToDeliver = orders.filter((o) => o.status === 'APPROVED');
  const totalRevenue = orders
    .filter((o) => o.status !== 'REJECTED')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Smart Dolfin Overview Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Live summary of client companies, products, and approved orders ready to deliver. Auto-refreshes every 15 seconds.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-2xs transition-colors shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-sky-600' : ''}`} />
          <span>{isRefreshing ? 'Refreshing...' : 'Refresh Now'}</span>
        </button>
      </div>

      {/* 4 Key Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Link
          href="/admin/orders"
          className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-sky-300 shadow-2xs transition-all"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Ready to Deliver</p>
            <Truck className="w-4 h-4 text-sky-600" />
          </div>
          <h3 className="text-2xl font-black text-sky-600 mt-2">
            {readyToDeliver.length} Orders
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Approved by Company HR</p>
        </Link>

        <Link
          href="/admin/companies"
          className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-2xs transition-all"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Active Companies</p>
            <Building2 className="w-4 h-4 text-indigo-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mt-2">{companies.length}</h3>
          <p className="text-[11px] text-slate-400 mt-1">Client workspaces</p>
        </Link>

        <Link
          href="/admin/inventory"
          className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-purple-300 shadow-2xs transition-all"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Active Products</p>
            <Package className="w-4 h-4 text-purple-600" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 mt-2">{products.length}</h3>
          <p className="text-[11px] text-slate-400 mt-1">In master catalog</p>
        </Link>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Total Order Value</p>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="text-2xl font-black text-emerald-700 mt-2">
            {formatINR(totalRevenue)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Across all companies</p>
        </div>
      </div>

      {/* Charts */}
      <DashboardCharts
        orders={orders}
        groupBy="company"
        titleLeft="Order Volume by Company"
      />

      {/* Quick Actions & Ready Orders */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Approved Orders Waiting for Delivery
            </h2>
            <p className="text-xs text-slate-500">
              Orders approved by Company HR that need packing and shipping
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-colors"
          >
            <span>Open All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {readyToDeliver.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            All HR-approved orders have been processed!
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {readyToDeliver.slice(0, 5).map((ord) => (
              <div
                key={ord.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-md">
                    {ord.id}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{ord.companyName}</p>
                    <p className="text-[11px] text-slate-500">
                      Requested by {ord.userName} • {ord.items.length} item(s)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-extrabold text-slate-900">
                    {formatINR(ord.totalAmount)}
                  </span>
                  <Link
                    href="/admin/orders"
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold"
                  >
                    Process →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
