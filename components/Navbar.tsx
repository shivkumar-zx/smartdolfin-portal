'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Building2,
  ShoppingBag,
  CheckCircle2,
  Users,
  Package,
  LogOut,
  UserPlus,
  LogIn,
  ClipboardList,
  Menu,
  X,
  User,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, UserSession } from '@/lib/mock-data';
import { getActiveUser, setActiveUser } from '@/lib/portal-store';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncUser = () => setCurrentUser(getActiveUser());
    syncUser();
    setMobileMenuOpen(false);
    window.addEventListener('smartdolf_auth_change', syncUser);
    return () => window.removeEventListener('smartdolf_auth_change', syncUser);
  }, [pathname]);

  const handleSignOut = () => {
    setActiveUser(null);
    setCurrentUser(null);
    setMobileMenuOpen(false);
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

  const navLinkClass = (href: string, activeColor = 'bg-sky-600') =>
    `px-3 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 ${
      pathname === href
        ? `${activeColor} text-white font-bold`
        : 'text-slate-300 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#0b192c] border-b border-slate-800 shadow-lg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Active Company Badge */}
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

            {currentUser?.companyName && (
              <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-sky-200 bg-sky-950/80 px-2.5 py-1 rounded-md border border-sky-800/80">
                <Building2 className="w-3.5 h-3.5 text-sky-400" />
                <span>{currentUser.companyName}</span>
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/catalog" className={navLinkClass('/catalog')}>
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              <span>Product Catalog</span>
            </Link>

            {currentUser && (
              <Link href="/orders" className={navLinkClass('/orders')}>
                <ClipboardList className="w-4 h-4 text-sky-400" />
                <span>My Orders</span>
              </Link>
            )}

            {currentUser?.role === 'COMPANY_ADMIN' && (
              <>
                <Link href="/approvals" className={navLinkClass('/approvals')}>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>HR Approvals</span>
                </Link>
                <Link href="/company/employees" className={navLinkClass('/company/employees')}>
                  <UserPlus className="w-4 h-4 text-emerald-400" />
                  <span>Manage Employees</span>
                </Link>
              </>
            )}

            {currentUser?.role === 'SUPER_ADMIN' && (
              <>
                <Link
                  href="/admin/inventory"
                  className={navLinkClass('/admin/inventory', 'bg-purple-600')}
                >
                  <Package className="w-4 h-4 text-purple-400" />
                  <span>Catalog CRUD</span>
                </Link>
                <Link href="/admin/orders" className={navLinkClass('/admin/orders')}>
                  <Package className="w-4 h-4 text-sky-400" />
                  <span>Fulfillment Desk</span>
                </Link>
                <Link
                  href="/admin/companies"
                  className={navLinkClass('/admin/companies', 'bg-indigo-600')}
                >
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>Company Accounts</span>
                </Link>
              </>
            )}
          </nav>

          {/* User Pill, Sign Out & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            {currentUser ? (
              <>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-xl border border-slate-700 hover:border-sky-500/60 bg-slate-900/90 transition-colors"
                  title="View Profile & Change Password"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-cyan-400 text-slate-950 flex items-center justify-center text-xs font-extrabold">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="hidden sm:block text-xs leading-tight">
                    <p className="font-semibold text-white truncate max-w-[140px]">
                      {currentUser.name}
                    </p>
                    <p className="text-[10px] text-sky-400 font-bold uppercase tracking-wider">
                      {currentUser.role.replace('_', ' ')}
                    </p>
                  </div>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 hover:bg-red-500/20 hover:border-red-500/40 text-xs font-semibold text-slate-200 hover:text-red-200 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-sm transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-slate-700 text-slate-200 hover:bg-white/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#081322] px-4 py-4 space-y-2">
          {currentUser?.companyName && (
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-800/60 mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>{currentUser.companyName}</span>
            </div>
          )}

          <Link href="/catalog" className={navLinkClass('/catalog')}>
            <ShoppingBag className="w-4 h-4 text-sky-400" />
            <span>Product Catalog</span>
          </Link>

          {currentUser && (
            <>
              <Link href="/orders" className={navLinkClass('/orders')}>
                <ClipboardList className="w-4 h-4 text-sky-400" />
                <span>My Orders</span>
              </Link>
              <Link href="/profile" className={navLinkClass('/profile')}>
                <User className="w-4 h-4 text-sky-400" />
                <span>My Profile & Password</span>
              </Link>
            </>
          )}

          {currentUser?.role === 'COMPANY_ADMIN' && (
            <>
              <Link href="/approvals" className={navLinkClass('/approvals')}>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>HR Approvals</span>
              </Link>
              <Link href="/company/employees" className={navLinkClass('/company/employees')}>
                <UserPlus className="w-4 h-4 text-emerald-400" />
                <span>Manage Employees</span>
              </Link>
            </>
          )}

          {currentUser?.role === 'SUPER_ADMIN' && (
            <>
              <Link
                href="/admin/inventory"
                className={navLinkClass('/admin/inventory', 'bg-purple-600')}
              >
                <Package className="w-4 h-4 text-purple-400" />
                <span>Catalog CRUD</span>
              </Link>
              <Link href="/admin/orders" className={navLinkClass('/admin/orders')}>
                <Package className="w-4 h-4 text-sky-400" />
                <span>Fulfillment Desk</span>
              </Link>
              <Link
                href="/admin/companies"
                className={navLinkClass('/admin/companies', 'bg-indigo-600')}
              >
                <Users className="w-4 h-4 text-indigo-400" />
                <span>Company Accounts</span>
              </Link>
            </>
          )}

          {currentUser && (
            <button
              onClick={handleSignOut}
              className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold text-red-300 hover:bg-red-500/20 flex items-center gap-2 mt-2 border-t border-slate-800 pt-3"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
