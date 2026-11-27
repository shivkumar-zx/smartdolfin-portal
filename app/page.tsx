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
  Package, 
  Sparkles,
  ExternalLink,
  Layers
} from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '@/lib/mock-data';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Welcome Banner Styled Exactly Like TheSmartDolfin.com */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071322] via-[#0b1e38] to-[#04336c] text-white p-8 sm:p-14 shadow-2xl border border-sky-900/40">
        <div className="relative z-10 max-w-3xl space-y-5">
          {/* Brand Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wide">
            <img src={OFFICIAL_LOGO_URL} alt="Smart Dolfin" className="w-4 h-4 object-contain" />
            <span>OFFICIAL B2B CORPORATE REQUISITION PORTAL</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Industrial Safety, PPE Gear & Corporate Procurement
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Direct B2B partner access to Smart Dolfin’s certified safety gloves, protective footwear, coveralls, and industrial gear with automated 1-click corporate HR authorization.
          </p>

          <div className="pt-3 flex flex-wrap gap-3.5">
            <Link 
              href="/catalog" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Real Catalog (28 Products)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link 
              href="/login" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-xs transition-all"
            >
              <Lock className="w-4 h-4 text-sky-400" />
              <span>Sign In to Portal</span>
            </Link>
          </div>
        </div>

        {/* Decorative backdrop elements */}
        <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 3 Interactive Workspaces */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Active Portal Workspaces</h2>
            <p className="text-xs text-slate-500">Test the complete flow from corporate employee order to HR approval and Smart Dolfin fulfillment</p>
          </div>
          <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200 w-fit">
            ✓ Multi-Tenant Isolation Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Employee Storefront */}
          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold border border-sky-100 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Employee Storefront</h3>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">Role: Corporate Staff (Adani / L&T / Tata)</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Real products scraped from thesmartdolfin.com
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Filter by Coveralls, Gloves, Helmets, Shoes
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  Slide-over requisition cart with HR notes
                </li>
              </ul>
            </div>
            <Link 
              href="/catalog" 
              className="mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
            >
              <span>Launch Storefront</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: Company Admin (HR) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Company HR & HSE Desk</h3>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">Role: Client HR / Procurement Head</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  1-Click Instant Email & Web Approvals
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Rejection workflow with reason logging
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Live spend tracking in Indian Rupees (₹)
                </li>
              </ul>
            </div>
            <Link 
              href="/approvals" 
              className="mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs"
            >
              <span>Manage Approvals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Super Admin */}
          <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold border border-purple-100 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Smart Dolfin Operations</h3>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">Role: Super Admin</p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Consolidated fulfillment pipeline
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Onboard client companies & invite links
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Master orders CSV export
                </li>
              </ul>
            </div>
            <Link 
              href="/admin/orders" 
              className="mt-6 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-xs"
            >
              <span>Fulfillment Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Feature & Security Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-3.5 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-900">Tenant Data Isolation</h4>
            <p className="text-[11px] text-slate-500">Adani, L&T, and Tata data strictly segregated</p>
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
