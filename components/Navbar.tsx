'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Package, 
  ChevronDown,
  Layers
} from 'lucide-react';
import { INITIAL_USERS, UserSession } from '@/lib/mock-data';

export default function Navbar() {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<UserSession>(INITIAL_USERS[2]); // Default to Employee (Rohan)
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  // Load active user from localStorage if saved
  useEffect(() => {
    const saved = localStorage.getItem('smartdolf_active_user');
    if (saved) {
      try {
        setCurrentUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSelectRole = (user: UserSession) => {
    setCurrentUser(user);
    localStorage.setItem('smartdolf_active_user', JSON.stringify(user));
    setIsRoleDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Company Badge */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                🐬
              </div>
              <div>
                <span className="font-extrabold text-slate-900 tracking-tight text-lg">Smart Dolfin</span>
                <span className="hidden sm:inline-block ml-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                  B2B Portal
                </span>
              </div>
            </Link>

            {currentUser.companyName && (
              <div className="hidden md:flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{currentUser.companyName}</span>
              </div>
            )}
          </div>

          {/* Navigation Links based on active role */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link 
              href="/catalog" 
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                pathname === '/catalog' 
                  ? 'bg-sky-50 text-sky-700 font-semibold' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" />
                <span>Product Catalog</span>
              </div>
            </Link>

            {(currentUser.role === 'COMPANY_ADMIN' || currentUser.role === 'SUPER_ADMIN') && (
              <Link 
                href="/approvals" 
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname === '/approvals' 
                    ? 'bg-sky-50 text-sky-700 font-semibold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>HR Approvals</span>
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.2 rounded-full">1</span>
                </div>
              </Link>
            )}

            {currentUser.role === 'SUPER_ADMIN' && (
              <>
                <Link 
                  href="/admin/orders" 
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    pathname === '/admin/orders' 
                      ? 'bg-sky-50 text-sky-700 font-semibold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-sky-600" />
                    <span>Fulfillment Desk</span>
                  </div>
                </Link>

                <Link 
                  href="/admin/companies" 
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    pathname === '/admin/companies' 
                      ? 'bg-sky-50 text-sky-700 font-semibold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-indigo-600" />
                    <span>Companies</span>
                  </div>
                </Link>
              </>
            )}
          </nav>

          {/* Role Switcher Toolbar (Crucial for Client Testing & Demos) */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-lg border border-slate-300 hover:border-slate-400 bg-white text-left transition-all shadow-xs"
            >
              <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-semibold">
                {currentUser.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-xs leading-tight">
                <p className="font-semibold text-slate-800 truncate max-w-[120px]">{currentUser.name}</p>
                <p className="text-[10px] text-sky-600 font-bold uppercase tracking-wider">{currentUser.role.replace('_', ' ')}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-slate-200 shadow-xl py-2 z-50">
                <div className="px-3 py-2 border-b border-slate-100 bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Test As Different Role:
                </div>
                {INITIAL_USERS.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleSelectRole(user)}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-sky-50 transition-colors flex items-start gap-2.5 ${
                      currentUser.id === user.id ? 'bg-sky-50/80 font-semibold text-sky-900' : 'text-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      {user.role === 'SUPER_ADMIN' ? (
                        <ShieldCheck className="w-4 h-4 text-purple-600" />
                      ) : user.role === 'COMPANY_ADMIN' ? (
                        <Building2 className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Users className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{user.name}</p>
                      <p className="text-[11px] text-slate-500">{user.email}</p>
                      <span className="inline-block mt-0.5 text-[9px] px-1.5 py-0.2 rounded bg-slate-200/70 text-slate-700 font-bold">
                        {user.role}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
