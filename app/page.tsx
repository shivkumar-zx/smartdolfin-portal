'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Lock,
  MailCheck,
  Package
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-900 via-sky-800 to-slate-900 text-white p-8 sm:p-12 shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-semibold uppercase tracking-wider">
            <span>Corporate B2B Procurement Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Streamlined Employee Ordering & 1-Click Approvals
          </h1>
          <p className="text-sky-100 text-sm sm:text-base leading-relaxed">
            Welcome to the Smart Dolfin B2B Portal. Corporate staff can request verified inventory, while HR managers approve requisitions instantly via email or web dashboard.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link 
              href="/catalog" 
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm shadow-md transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/approvals" 
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-sm border border-white/20 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>HR Approval Queue</span>
            </Link>
          </div>
        </div>

        {/* Decorative graphic background element */}
        <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 3-Role Interactive Hub Navigator */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Explore Portal Workspaces</h2>
            <p className="text-xs text-slate-500">Switch workspaces to test how each role experiences the system</p>
          </div>
          <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
            Multi-Tenant Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Employee Storefront */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Employee Storefront</h3>
                <p className="text-xs text-slate-500 mt-1">Role: Corporate Employee</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Category filtering & instant search
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Slide-over requisition cart
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Personal order tracking
                </li>
              </ul>
            </div>
            <Link 
              href="/catalog" 
              className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all"
            >
              <span>Open Storefront</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Company Admin (HR) */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Company HR Desk</h3>
                <p className="text-xs text-slate-500 mt-1">Role: Company Admin</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  1-Click Email & Web Approvals
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Company spend tracking
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Employee invitation roster
                </li>
              </ul>
            </div>
            <Link 
              href="/approvals" 
              className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all"
            >
              <span>Manage Approvals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Super Admin */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Super Admin Desk</h3>
                <p className="text-xs text-slate-500 mt-1">Role: Smart Dolfin Operations</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Master fulfillment & dispatch
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Onboard new corporate clients
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Global inventory & pricing
                </li>
              </ul>
            </div>
            <Link 
              href="/admin/orders" 
              className="mt-6 inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all"
            >
              <span>Fulfillment Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Trust & Architecture Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <Lock className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900">Tenant Data Isolation</h4>
            <p className="text-[11px] text-slate-500">Zero data leaks between corporate clients</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <MailCheck className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900">1-Click Signed Approvals</h4>
            <p className="text-[11px] text-slate-500">HMAC cryptographic token verification</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-2xs">
          <TrendingUp className="w-5 h-5 text-indigo-600 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-slate-900">Vercel & Supabase Ready</h4>
            <p className="text-[11px] text-slate-500">Scalable to thousands of concurrent users</p>
          </div>
        </div>
      </div>
    </div>
  );
}
