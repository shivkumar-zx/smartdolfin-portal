'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  ShoppingBag,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Lock,
  MailCheck,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, UserSession } from '@/lib/mock-data';
import { getActiveUser } from '@/lib/portal-store';

export default function HomePage() {
  const [user, setUser] = useState<UserSession | null>(null);

  useEffect(() => {
    setUser(getActiveUser());
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071322] via-[#0b1e38] to-[#04336c] text-white p-8 sm:p-14 shadow-2xl border border-sky-900/40">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wide">
            <img src={OFFICIAL_LOGO_URL} alt="Smart Dolfin" className="w-4 h-4 object-contain" />
            <span>OFFICIAL B2B CORPORATE REQUISITION PORTAL</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Industrial Safety, PPE Gear & Corporate Procurement
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Direct B2B partner access to Smart Dolfin’s certified safety gloves, protective footwear, coveralls, and industrial gear with company-controlled employee accounts and HR approval.
          </p>

          <div className="pt-3 flex flex-wrap gap-3.5">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Product Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {!user ? (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-xs transition-all"
              >
                <Lock className="w-4 h-4 text-sky-400" />
                <span>Sign In to Portal</span>
              </Link>
            ) : (
              <Link
                href={
                  user.role === 'SUPER_ADMIN'
                    ? '/admin/companies'
                    : user.role === 'COMPANY_ADMIN'
                    ? '/approvals'
                    : '/catalog'
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-xs transition-all"
              >
                <span>Go to My Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 3-Tier Workflow Explanation */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              How Smart Dolfin B2B Works
            </h2>
            <p className="text-xs text-slate-500">
              Clean 3-step corporate provisioning and approval workflow
            </p>
          </div>
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 w-fit">
            ✓ Strict Multi-Tenant Isolation
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">
                1. Smart Dolfin Onboards Company
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Super Admin creates a private company account and issues login credentials to the company’s HR or Owner.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">
                2. Company HR Creates Employees
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Company HR logs in, adds their authorized staff accounts, and approves or rejects employee purchase requests.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg">
                3. Employees Request & Track
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Employees log in, filter Smart Dolfin’s safety catalog, and submit requisitions that route to HR and then Smart Dolfin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-900">Tenant Data Isolation</h4>
            <p className="text-[11px] text-slate-500">Each company sees only its own staff & orders</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <MailCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-900">1-Click Signed Approvals</h4>
            <p className="text-[11px] text-slate-500">HMAC cryptographic token verification</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-900">Next.js & Supabase</h4>
            <p className="text-[11px] text-slate-500">Sub-second page loads & scalable cloud hosting</p>
          </div>
        </div>
      </div>
    </div>
  );
}
