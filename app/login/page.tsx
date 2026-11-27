'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  ShieldCheck, 
  Users, 
  ArrowRight, 
  Lock, 
  Mail, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { INITIAL_USERS, OFFICIAL_LOGO_URL, UserSession } from '@/lib/mock-data';

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<'EMPLOYEE' | 'COMPANY_ADMIN' | 'SUPER_ADMIN'>('EMPLOYEE');
  const [email, setEmail] = useState('suresh.p@adani.com');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectPreset = (user: UserSession) => {
    setSelectedRole(user.role);
    setEmail(user.email);
    setPassword('••••••••••••');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const user = INITIAL_USERS.find(u => u.role === selectedRole) || INITIAL_USERS[2];
    localStorage.setItem('smartdolf_active_user', JSON.stringify(user));

    setTimeout(() => {
      setIsLoading(false);
      if (user.role === 'SUPER_ADMIN') {
        router.push('/admin/orders');
      } else if (user.role === 'COMPANY_ADMIN') {
        router.push('/approvals');
      } else {
        router.push('/catalog');
      }
    }, 600);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-6 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white">
        
        {/* Left Side: Brand Showcase & Atmosphere */}
        <div className="bg-gradient-to-br from-[#0b192c] via-[#092244] to-[#04336c] p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src={OFFICIAL_LOGO_URL} 
                alt="Smart Dolfin Logo" 
                className="w-12 h-12 object-contain rounded-xl bg-white/10 p-1 backdrop-blur-sm border border-white/20"
              />
              <div>
                <h2 className="text-xl font-black tracking-tight text-white leading-none">Smart Dolfin</h2>
                <span className="text-[10px] uppercase font-bold tracking-widest text-sky-300">
                  B2B Corporate Portal
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-200 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>Verified Corporate Partner Access</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                Industrial Safety & Corporate Procurement
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Log into your company’s authorized space to order PPE gear, safety shoes, gloves, and coveralls with dual-channel HR approval.
              </p>
            </div>

            <div className="pt-4 space-y-2.5 text-xs text-sky-100/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Strict multi-tenant company isolation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>1-Click signed email authorization</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real-time B2B order tracking & fulfillment</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 text-[11px] text-slate-400">
            Powered by Smart Dolfin • thesmartdolfin.com
          </div>

          {/* Decorative glowing gradient sphere */}
          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Right Side: Sign-In Form & 1-Click Role Switcher */}
        <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Portal Sign In</h2>
              <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
                Secure SSL
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Select your account role to sign in directly</p>

            {/* Quick 1-Click Preset Selector for Live Demos */}
            <div className="mt-4 space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Quick Demo Login As:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectPreset(INITIAL_USERS[2])}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedRole === 'EMPLOYEE'
                      ? 'border-sky-600 bg-sky-50/80 ring-2 ring-sky-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                  }`}
                >
                  <Users className="w-4 h-4 text-sky-600 mb-1" />
                  <p className="text-[11px] font-bold text-slate-900">Employee</p>
                  <p className="text-[9px] text-slate-400">Suresh (Adani)</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPreset(INITIAL_USERS[1])}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedRole === 'COMPANY_ADMIN'
                      ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-emerald-600 mb-1" />
                  <p className="text-[11px] font-bold text-slate-900">HR Admin</p>
                  <p className="text-[9px] text-slate-400">Rajesh (Adani)</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPreset(INITIAL_USERS[0])}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    selectedRole === 'SUPER_ADMIN'
                      ? 'border-purple-600 bg-purple-50/80 ring-2 ring-purple-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-purple-600 mb-1" />
                  <p className="text-[11px] font-bold text-slate-900">Super Admin</p>
                  <p className="text-[9px] text-slate-400">Smart Dolfin Ops</p>
                </button>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Corporate Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">Password</label>
                  <a href="#" className="text-[11px] font-semibold text-sky-600 hover:text-sky-800">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>{isLoading ? 'Authenticating...' : `Sign In as ${selectedRole.replace('_', ' ')}`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="text-center text-[11px] text-slate-400 border-t border-slate-100 pt-3">
            Protected by End-to-End Encryption & Tenant Isolation
          </div>
        </div>
      </div>
    </div>
  );
}
