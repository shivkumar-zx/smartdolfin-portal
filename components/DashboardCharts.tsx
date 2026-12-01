'use client';

import React from 'react';
import { BarChart3, PieChart } from 'lucide-react';
import { Order } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';

interface DashboardChartsProps {
  orders: Order[];
  groupBy: 'department' | 'company';
  titleLeft: string;
}

const BAR_COLORS = [
  'bg-sky-600',
  'bg-emerald-600',
  'bg-indigo-600',
  'bg-purple-600',
  'bg-amber-500',
  'bg-cyan-600',
];

export default function DashboardCharts({
  orders,
  groupBy,
  titleLeft,
}: DashboardChartsProps) {
  // Aggregate spend by department or company
  const spendMap = new Map<string, { amount: number; count: number }>();
  for (const ord of orders) {
    if (ord.status === 'REJECTED') continue;
    const key =
      groupBy === 'company'
        ? ord.companyName || 'Corporate Client'
        : ord.userDepartment || 'General';
    const current = spendMap.get(key) || { amount: 0, count: 0 };
    spendMap.set(key, {
      amount: current.amount + ord.totalAmount,
      count: current.count + 1,
    });
  }

  const bars = Array.from(spendMap.entries())
    .map(([label, stats]) => ({ label, ...stats }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 6);

  const maxAmount = Math.max(...bars.map((b) => b.amount), 1);

  // Aggregate order statuses
  const totalOrders = orders.length;
  const statusBuckets = [
    {
      label: 'Pending HR Approval',
      count: orders.filter((o) => o.status === 'PENDING_APPROVAL').length,
      color: 'bg-amber-500',
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      label: 'Approved & Processing',
      count: orders.filter(
        (o) => o.status === 'APPROVED' || o.status === 'PROCESSING'
      ).length,
      color: 'bg-emerald-500',
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      label: 'Dispatched & Delivered',
      count: orders.filter(
        (o) => o.status === 'DISPATCHED' || o.status === 'COMPLETED'
      ).length,
      color: 'bg-sky-500',
      badge: 'bg-sky-50 text-sky-800 border-sky-200',
    },
    {
      label: 'Rejected',
      count: orders.filter((o) => o.status === 'REJECTED').length,
      color: 'bg-red-500',
      badge: 'bg-red-50 text-red-800 border-red-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Left Chart: Spend Breakdown Bar Graph */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">{titleLeft}</h3>
              <p className="text-[11px] text-slate-400">Live spend volume in INR (₹)</p>
            </div>
          </div>
        </div>

        {bars.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-400">
            No active order data to chart yet.
          </div>
        ) : (
          <div className="space-y-3 pt-1">
            {bars.map((bar, idx) => {
              const pct = Math.max(Math.round((bar.amount / maxAmount) * 100), 4);
              return (
                <div key={bar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 truncate max-w-[180px]">
                      {bar.label}
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatINR(bar.amount)}{' '}
                      <span className="text-[10px] font-normal text-slate-400">
                        ({bar.count} {bar.count === 1 ? 'order' : 'orders'})
                      </span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        BAR_COLORS[idx % BAR_COLORS.length]
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Right Chart: Order Pipeline Status Breakdown */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <PieChart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Order Status Breakdown
              </h3>
              <p className="text-[11px] text-slate-400">
                Distribution across {totalOrders} total {totalOrders === 1 ? 'order' : 'orders'}
              </p>
            </div>
          </div>
        </div>

        {totalOrders === 0 ? (
          <div className="py-10 text-center text-xs text-slate-400">
            Submit an order to see live pipeline analytics.
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            {/* Stacked Segmented Bar */}
            <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden flex">
              {statusBuckets.map((bucket) => {
                if (bucket.count === 0) return null;
                const widthPct = (bucket.count / totalOrders) * 100;
                return (
                  <div
                    key={bucket.label}
                    className={`${bucket.color} h-full transition-all duration-500`}
                    style={{ width: `${widthPct}%` }}
                    title={`${bucket.label}: ${bucket.count}`}
                  />
                );
              })}
            </div>

            {/* Legend Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              {statusBuckets.map((bucket) => {
                const pct =
                  totalOrders > 0 ? Math.round((bucket.count / totalOrders) * 100) : 0;
                return (
                  <div
                    key={bucket.label}
                    className={`p-3 rounded-xl border ${bucket.badge} flex items-center justify-between`}
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wide opacity-80">
                        {bucket.label}
                      </p>
                      <p className="text-lg font-black mt-0.5">{bucket.count}</p>
                    </div>
                    <span className="text-xs font-extrabold opacity-75">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
