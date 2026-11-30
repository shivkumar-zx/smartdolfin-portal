'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Building2, 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Package, 
  ChevronDown,
  LogOut,
  UserPlus,
  Layers
} from 'lucide-react';
import { INITIAL_USERS, OFFICIAL_LOGO_URL, UserSession } from '@/lib/mock-data';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSession>(INITIAL_USERS[2]); // Default to Employee (Suresh)
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  // Load active user from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('smartdolf_active_user');
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, [pathname]);

  const handleSelectRole = (user: UserSession) => {
    setCurrentUser(user);
    localStorage.setItem('smartdolf_active_user', JSON.stringify(user));
    setIsRoleDropdownOpen(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem('smartdolf_active_user');
    router.push('/login');
  };

  if (pathname === '/login') {
    return (
      <header className="bg-[#0b192c] border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img 
              src={OFFICIAL_LOGO_URL} 
              alt="Smart Dolfin Logo" 
              className="w-9 h-9 object-contain rounded-lg bg-white/10 p-0.5 border border-white/20"
            />
            <div>
              <span className="font-extrabold text-white tracking-tight text-lg">Smart Dolfin</span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                Official B2B Portal
              </span>
            </div>
          </Link>
          <a 
            href="https://thesmartdolfin.com/" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs text-sky-300 hover:text-white font-medium transition-colors"
          >
            ← Back to Main Website
          </a>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-[#0b192c] border-b border-slate-800 shadow-lg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Company Badge */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <img 
                src={OFFICIAL_LOGO_URL} 
                alt="Smart Dolfin Logo" 
                className="w-9 h-9 object-contain rounded-lg bg-white/10 p-0.5 border border-white/20 shadow-xs"
              />
              <div>
                <span className="font-extrabold text-white tracking-tight text-lg">Smart Dolfin</span>
                <span className="hidden sm:inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  B2B Portal
                </span>
              </div>
            </Link>

            {currentUser.companyName && (
              <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-sky-200 bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/80">
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{currentUser.companyName}</span>
              </div>
            )}
          </div>

          {/* Navigation Links based on active role */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link 
              href="/catalog" 
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                pathname === '/catalog' 
                  ? 'bg-sky-600 text-white font-bold' 
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-sky-400" />
                <span>Product Catalog</span>
              </div>
            </Link>

            {/* Company Admin Links */}
            {(currentUser.role === 'COMPANY_ADMIN' || currentUser.role === 'SUPER_ADMIN') && (
              <>
                <Link 
                  href="/approvals" 
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    pathname === '/approvals' 
                      ? 'bg-sky-600 text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>HR Approvals</span>
                    <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.2 rounded-full">1</span>
                  </div>
                </Link>

                <Link 
                  href="/company/employees" 
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    pathname === '/company/employees' 
                      ? 'bg-sky-600 text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <UserPlus className="w-4 h-4 text-emerald-400" />
                    <span>Manage Employees</span>
                  </div>
                </Link>
              </>
            )}

            {/* Super Admin Links */}
            {currentUser.role === 'SUPER_ADMIN' && (
              <>
                <Link 
                  href="/admin/inventory" 
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    pathname === '/admin/inventory' 
                      ? 'bg-purple-600 text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-purple-400" />
                    <span>Catalog CRUD</span>
                  </div>
                </Link>

                <Link 
                  href="/admin/orders" 
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    pathname === '/admin/orders' 
                      ? 'bg-sky-600 text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-sky-400" />
                    <span>Fulfillment Desk</span>
                  </div>
                </Link>

                <Link 
                  href="/admin/companies" 
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    pathname === '/admin/companies' 
                      ? 'bg-indigo-600 text-white font-bold' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-indigo-400" />
                    <span>Company Accounts</span>
                  </div>
                </Link>
              </>
            )}
          </nav>

          {/* User Account / Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-900/90 text-left transition-all shadow-sm"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-cyan-400 text-slate-950 flex items-center justify-center text-xs font-extrabold">
                {currentUser.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-xs leading-tight">
                <p className="font-semibold text-white truncate max-w-[130px]">{currentUser.name}</p>
                <p className="text-[10px] text-sky-400 font-bold uppercase tracking-wider">{currentUser.role.replace('_', ' ')}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-slate-200 shadow-2xl py-2 z-50 text-slate-900">
                <div className="px-3 py-2 border-b border-slate-100 bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Switch Role Preview:</span>
                  <Link href="/login" onClick={() => setIsRoleDropdownOpen(false)} className="text-[10px] font-bold text-sky-600 hover:text-sky-800">
                    Login Screen →
                  </Link>
                </div>
                {INITIAL_USERS.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleSelectRole(user)}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-sky-50 transition-colors flex items-start gap-2.5 ${
                      currentUser.id === user.id ? 'bg-sky-50/90 font-semibold text-sky-950' : 'text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      {user.role === 'SUPER_ADMIN' ? (
                        <ShieldCheck className="w-4 h-4 text-purple-600" />
                      ) : user.role === 'COMPANY_ADMIN' ? (
                        <Building2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Users className="w-4 h-4 text-sky-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-[11px] text-slate-500">{user.email}</p>
                      <span className="inline-block mt-0.5 text-[9px] px-1.5 py-0.2 rounded bg-slate-200 text-slate-800 font-bold">
                        {user.role}
                      </span>
                    </div>
                  </button>
                ))}

                <div className="border-t border-slate-100 pt-1 mt-1">
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2 font-semibold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
