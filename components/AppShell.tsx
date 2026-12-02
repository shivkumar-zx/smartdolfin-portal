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
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL, Order, UserSession } from '@/lib/mock-data';
import { getActiveUser, setActiveUser } from '@/lib/portal-store';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Default closed (icon-only on desktop)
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

  if (pathname === '/login' || !currentUser) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <header className="bg-[#0d1029] border-b border-white/10 shadow-md text-white">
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
                <span className="hidden sm:inline-block ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EABF56]/20 text-[#EABF56] border border-[#EABF56]/30">
                  Corporate Portal
                </span>
              </div>
            </Link>

            {pathname === '/login' ? (
              <a
                href="https://thesmartdolfin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#EABF56] hover:text-white font-medium transition-colors"
              >
                ← Back to Main Website
              </a>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EABF56] hover:bg-[#eebd53] text-[#0F0F30] font-bold text-xs shadow-sm transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}
          </div>
        </header>
        <main key={pathname} className="flex-1 w-full px-4 sm:px-6 py-6 animate-sd-page-enter">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Smart Dolfin Corporate Portal.
        </footer>
      </div>
    );
  }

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

  const SidebarContent = ({ expanded }: { expanded: boolean }) => (
    <div className="flex flex-col h-full justify-between p-3">
      <div className="space-y-5">
        {/* Brand + Collapse/Expand Toggle */}
        <div
          className={`flex items-center ${
            expanded ? 'justify-between px-2' : 'justify-center'
          } pt-1`}
        >
          <Link href={navItems[0].href} className="flex items-center gap-2.5">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Smart Dolfin Logo"
              className="w-9 h-9 object-contain rounded-lg bg-white/10 p-0.5 border border-white/20 shrink-0"
            />
            {expanded && (
              <div>
                <span className="font-extrabold text-white tracking-tight text-base block leading-none">
                  Smart Dolfin
                </span>
                <span className="text-[10px] font-bold text-[#EABF56] uppercase tracking-wider">
                  {currentUser.role === 'SUPER_ADMIN'
                    ? 'Master Admin'
                    : currentUser.role === 'COMPANY_ADMIN'
                    ? 'Company HR'
                    : 'Employee'}
                </span>
              </div>
            )}
          </Link>

          {expanded && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Collapse Sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {!expanded && (
          <div className="hidden lg:flex justify-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl bg-white/5 hover:bg-[#EABF56]/20 text-[#EABF56] hover:text-white border border-white/10 transition-colors"
              title="Expand Sidebar"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Company Badge (shown when expanded) */}
        {expanded && currentUser.companyName && (
          <div className="flex items-center gap-2 text-xs font-semibold text-[#EABF56] bg-white/5 px-3 py-2 rounded-xl border border-white/10">
            <Building2 className="w-4 h-4 text-[#EABF56] shrink-0" />
            <span className="truncate">{currentUser.companyName}</span>
          </div>
        )}

        {/* Navigation Links with Sliding Jelly Gold Pill & Hover Tooltips */}
        <nav className="relative space-y-1.5">
          {(() => {
            const activeIndex = navItems.findIndex((item) => item.href === pathname);
            if (activeIndex === -1) return null;
            return (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 h-[40px] rounded-xl bg-[#EABF56] shadow-lg shadow-[#EABF56]/25 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                style={{
                  transform: `translateY(${activeIndex * 46}px)`,
                }}
              />
            );
          })()}

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative z-10 flex items-center h-[40px] ${
                  expanded ? 'gap-3 px-3' : 'justify-center px-2'
                } rounded-xl text-xs font-semibold transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-90 ${
                  active
                    ? 'text-[#0F0F30] font-bold animate-sd-jelly'
                    : 'text-slate-300 hover:text-white hover:bg-white/10 hover:scale-105'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 ${
                    active ? 'text-[#0F0F30]' : 'text-[#EABF56]'
                  }`}
                />
                {expanded && <span className="truncate">{item.label}</span>}

                {/* Floating Fluffy Jelly Hover Label when Sidebar is Collapsed */}
                {!expanded && (
                  <span className="pointer-events-none opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] absolute left-full ml-3 px-3.5 py-1.5 rounded-xl bg-[#0F0F30] text-[#EABF56] text-xs font-bold whitespace-nowrap shadow-xl border border-white/15 z-50">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sign Out with Hover Tooltip when Collapsed */}
      <div className="pt-3 border-t border-white/10">
        <button
          onClick={handleSignOut}
          className={`group relative w-full flex items-center ${
            expanded ? 'gap-3 px-3' : 'justify-center px-2'
          } py-2.5 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {expanded && <span>Sign Out</span>}

          {!expanded && (
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-slate-900 text-red-300 text-xs font-bold whitespace-nowrap shadow-xl border border-slate-700 z-50">
              Sign Out
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Desktop Collapsible Sidebar (Default Collapsed Icon Rail) */}
      <aside
        className={`hidden lg:block shrink-0 bg-[#0d1029] text-white border-r border-white/10 sticky top-0 h-screen transition-all duration-200 z-40 ${
          sidebarOpen ? 'w-64' : 'w-[72px]'
        }`}
      >
        <SidebarContent expanded={sidebarOpen} />
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#0F0F30]/60 backdrop-blur-xs"
          />
          <aside className="relative w-64 max-w-[80vw] bg-[#0d1029] text-white h-full z-10 shadow-2xl">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent expanded={true} />
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Open Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Desktop Toggle Button in Top Bar too */}
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors"
              title={sidebarOpen ? 'Close Sidebar' : 'Open Sidebar'}
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="hidden sm:block text-xs text-slate-500 font-medium">
              Welcome back, <strong className="text-slate-900">{currentUser.name}</strong>
              {currentUser.companyName && (
                <span className="ml-2 px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 font-semibold border border-sky-100">
                  {currentUser.companyName}
                </span>
              )}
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

        <main key={pathname} className="flex-1 w-full px-4 sm:px-6 py-6 animate-sd-page-enter">
          {children}
        </main>
      </div>
    </div>
  );
}
