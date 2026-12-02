'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
  LayoutDashboard,
  Bell,
  Truck,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, Order, UserSession } from '@/lib/mock-data';
import { getActiveUser, setActiveUser } from '@/lib/portal-store';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<
    { id: string; text: string; href: string; time: string }[]
  >([]);

  const loadNotifications = useCallback(async (user: UserSession | null) => {
    if (!user) {
      setNotifications([]);
      return;
    }
    try {
      let url = '/api/orders';
      if (user.role === 'COMPANY_ADMIN' && user.companyId) {
        url = `/api/orders?companyId=${encodeURIComponent(user.companyId)}`;
      } else if (user.role === 'EMPLOYEE') {
        url = `/api/orders?userId=${encodeURIComponent(user.id)}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.orders)) return;

      const orders: Order[] = data.orders;
      if (user.role === 'COMPANY_ADMIN') {
        const pending = orders.filter((o) => o.status === 'PENDING_APPROVAL');
        setNotifications(
          pending.slice(0, 5).map((o) => ({
            id: o.id,
            text: `${o.userName} sent order #${o.id} for approval`,
            href: '/approvals',
            time: new Date(o.createdAt).toLocaleDateString(),
          }))
        );
      } else if (user.role === 'SUPER_ADMIN') {
        const ready = orders.filter((o) => o.status === 'APPROVED');
        setNotifications(
          ready.slice(0, 5).map((o) => ({
            id: o.id,
            text: `${o.companyName} approved order #${o.id} — ready to deliver`,
            href: '/admin/orders',
            time: new Date(o.createdAt).toLocaleDateString(),
          }))
        );
      } else {
        const recent = orders.filter((o) => o.status !== 'PENDING_APPROVAL');
        setNotifications(
          recent.slice(0, 5).map((o) => ({
            id: o.id,
            text: `Order #${o.id} is now ${o.status.replace('_', ' ').toLowerCase()}`,
            href: '/orders',
            time: new Date(o.createdAt).toLocaleDateString(),
          }))
        );
      }
    } catch {
      // Ignore background polling errors
    }
  }, []);

  useEffect(() => {
    const syncUser = () => {
      const u = getActiveUser();
      setCurrentUser(u);
      loadNotifications(u);
    };
    syncUser();
    setMobileMenuOpen(false);
    setNotifOpen(false);
    window.addEventListener('smartdolf_auth_change', syncUser);
    return () => window.removeEventListener('smartdolf_auth_change', syncUser);
  }, [pathname, loadNotifications]);

  // Auto-refresh notifications every 15 seconds
  useEffect(() => {
    if (!currentUser) return;
    const timer = setInterval(() => loadNotifications(currentUser), 15000);
    return () => clearInterval(timer);
  }, [currentUser, loadNotifications]);

  const handleSignOut = () => {
    setActiveUser(null);
    setCurrentUser(null);
    setMobileMenuOpen(false);
    router.push('/login');
  };

  // Public / Login / Guest view without sidebar
  if (pathname === '/login' || !currentUser) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <header className="bg-[#0b192c] border-b border-slate-800 shadow-md text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <img
                src={OFFICIAL_LOGO_URL}
                alt="Smart Dolfin Logo"
                className="w-9 h-9 object-contain rounded-lg bg-white/10 p-0.5 border border-white/20"
              />
              <div>
                <span className="font-extrabold text-white tracking-tight text-lg">
                  Smart Dolfin
                </span>
                <span className="hidden sm:inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  Corporate Portal
                </span>
              </div>
            </Link>

            {pathname === '/login' ? (
              <a
                href="https://thesmartdolfin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-sky-300 hover:text-white font-medium transition-colors"
              >
                ← Back to Main Website
              </a>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-sm transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </header>
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Smart Dolfin Corporate Portal.
        </footer>
      </div>
    );
  }

  // Role-specific sidebar items (strictly separated)
  const navItems =
    currentUser.role === 'SUPER_ADMIN'
      ? [
          { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
          { href: '/admin/companies', label: 'Companies', icon: Users },
          { href: '/admin/inventory', label: 'Manage Products', icon: Package },
          { href: '/admin/orders', label: 'Approved Orders', icon: Truck },
          { href: '/profile', label: 'My Profile', icon: User },
        ]
      : currentUser.role === 'COMPANY_ADMIN'
      ? [
          { href: '/approvals', label: 'Dashboard & Approvals', icon: CheckCircle2 },
          { href: '/company/employees', label: 'Employees', icon: UserPlus },
          { href: '/profile', label: 'My Profile', icon: User },
        ]
      : [
          { href: '/catalog', label: 'Browse Products', icon: ShoppingBag },
          { href: '/orders', label: 'My Orders', icon: ClipboardList },
          { href: '/profile', label: 'My Profile', icon: User },
        ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <Link href={navItems[0].href} className="flex items-center gap-2.5 px-2 py-1">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Smart Dolfin Logo"
            className="w-9 h-9 object-contain rounded-lg bg-white/10 p-0.5 border border-white/20"
          />
          <div>
            <span className="font-extrabold text-white tracking-tight text-base block leading-none">
              Smart Dolfin
            </span>
            <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
              {currentUser.role === 'SUPER_ADMIN'
                ? 'Master Admin'
                : currentUser.role === 'COMPANY_ADMIN'
                ? 'Company HR'
                : 'Employee'}
            </span>
          </div>
        </Link>

        {/* Company Badge */}
        {currentUser.companyName && (
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-200 bg-white/5 px-3 py-2 rounded-xl border border-white/10">
            <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="truncate">{currentUser.companyName}</span>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-900/30 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-sky-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sign Out */}
      <div className="pt-4 border-t border-white/10 space-y-2">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#0b192c] text-white border-r border-slate-800 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />
          <aside className="relative w-64 max-w-[80vw] bg-[#0b192c] text-white h-full z-10 shadow-2xl">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Open Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block text-xs text-slate-500 font-medium">
              Welcome back, <strong className="text-slate-900">{currentUser.name}</strong>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((prev) => !prev)}
                className="relative p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-200 shadow-2xl z-50 overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900">Notifications</span>
                    <span className="text-[10px] font-bold text-sky-600">Auto-updating</span>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400">
                      No new notifications right now.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <Link
                          key={n.id}
                          href={n.href}
                          onClick={() => setNotifOpen(false)}
                          className="block px-4 py-3 hover:bg-sky-50 transition-colors"
                        >
                          <p className="text-xs font-semibold text-slate-800">{n.text}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile Link */}
            <Link
              href="/profile"
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-slate-200 hover:border-sky-300 bg-slate-50 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center text-xs font-bold">
                {currentUser.name.charAt(0)}
              </div>
              <span className="hidden md:inline text-xs font-bold text-slate-800 max-w-[120px] truncate">
                {currentUser.name}
              </span>
            </Link>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
