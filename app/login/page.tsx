'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Lock,
  Mail,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, SUPER_ADMIN_ACCOUNT } from '@/lib/mock-data';
import { authenticateUser, setActiveUser } from '@/lib/portal-store';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const result = authenticateUser(email, password);
      setIsLoading(false);

      if (!result.success) {
        setError(result.error);
        return;
      }

      setActiveUser(result.user);

      if (result.user.role === 'SUPER_ADMIN') {
        router.push('/admin/companies');
      } else if (result.user.role === 'COMPANY_ADMIN') {
        router.push('/approvals');
      } else {
        router.push('/catalog');
      }
    }, 300);
  };

  const fillSuperAdmin = () => {
    setEmail(SUPER_ADMIN_ACCOUNT.email);
    setPassword(SUPER_ADMIN_ACCOUNT.password || '');
    setError(null);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-6 px-4">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-white">
        {/* Left Side: Brand Showcase */}
        <div className="bg-gradient-to-br from-[#0b192c] via-[#092244] to-[#04336c] p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={OFFICIAL_LOGO_URL}
                alt="Smart Dolfin Logo"
                className="w-12 h-12 object-contain rounded-xl bg-white/10 p-1 backdrop-blur-sm border border-white/20"
              />
              <div>
                <h2 className="text-xl font-black tracking-tight text-white leading-none">
                  Smart Dolfin
                </h2>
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
                Sign in with the credentials issued by Smart Dolfin (for Company HR Admins) or by your Company HR (for Employees).
              </p>
            </div>

            <div className="pt-4 space-y-2.5 text-xs text-sky-100/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Strict multi-tenant company isolation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Company HR creates & controls employee access</span>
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

          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Right Side: Real Sign-In Form */}
        <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Portal Sign In
              </h2>
              <span className="text-[10px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">
                Secure SSL
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Enter your Super Admin, Company HR, or Employee credentials
            </p>

            {error && (
              <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-600 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>{isLoading ? 'Verifying Credentials...' : 'Sign In to Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Master Super Admin Access Helper */}
            <div className="mt-6 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                  Smart Dolfin Master Admin
                </span>
                <button
                  type="button"
                  onClick={fillSuperAdmin}
                  className="text-[11px] font-bold text-purple-700 hover:text-purple-900 underline"
                >
                  Auto-fill Admin
                </button>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">
                Email: {SUPER_ADMIN_ACCOUNT.email} | Pass: {SUPER_ADMIN_ACCOUNT.password}
              </p>
            </div>
          </div>

          <div className="text-center text-[11px] text-slate-400 border-t border-slate-100 pt-3">
            Protected by End-to-End Encryption & Tenant Isolation
          </div>
        </div>
      </div>
    </div>
  );
}
