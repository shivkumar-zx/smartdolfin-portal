'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  User,
  Mail,
  Building2,
  ShieldCheck,
  Key,
  CheckCircle2,
  AlertCircle,
  Lock,
  BadgeCheck,
} from 'lucide-react';
import { UserSession } from '@/lib/mock-data';
import { getActiveUser } from '@/lib/portal-store';

export default function ProfilePage() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setUser(getActiveUser());
  }, []);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!user) return;
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', msg: 'New passwords do not match.' });
      return;
    }
    if (newPassword.length < 6) {
      setStatus({ type: 'error', msg: 'New password must be at least 6 characters.' });
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch('/api/auth/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          currentPassword,
          newPassword,
        }),
      });
      const data = await res.json();
      setIsSaving(false);

      if (!res.ok) {
        setStatus({ type: 'error', msg: data.error || 'Failed to update password.' });
        return;
      }

      setStatus({ type: 'success', msg: 'Your password has been updated successfully!' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setIsSaving(false);
      setStatus({ type: 'error', msg: 'Network error. Please try again.' });
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-lg font-extrabold text-slate-900">Sign In Required</h2>
        <p className="text-xs text-slate-500">
          Please sign in to view your profile and manage your password.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-sky-200">
          <User className="w-3.5 h-3.5" />
          <span>Account & Security</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">My Profile</h1>
        <p className="text-xs text-slate-500">
          View your corporate account details and update your login password.
        </p>
      </div>

      {/* Account Info Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white flex items-center justify-center text-xl font-black shadow-sm">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{user.name}</h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800 uppercase tracking-wider mt-1">
              <ShieldCheck className="w-3 h-3" />
              {user.role.replace('_', ' ')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
              <Mail className="w-3 h-3" /> Email Address
            </span>
            <p className="font-bold text-slate-900">{user.email}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
              <Building2 className="w-3 h-3" /> Organization
            </span>
            <p className="font-bold text-slate-900">
              {user.companyName || 'Smart Dolfin Headquarters'}
            </p>
          </div>

          {user.department && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400">Department</span>
              <p className="font-bold text-slate-900">{user.department}</p>
            </div>
          )}

          {user.employeeBadgeId && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
                <BadgeCheck className="w-3 h-3" /> Staff Badge ID
              </span>
              <p className="font-mono font-bold text-slate-900">{user.employeeBadgeId}</p>
            </div>
          )}
        </div>
      </div>

      {/* Change Password Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Key className="w-5 h-5 text-sky-600" />
          <h3 className="text-base font-extrabold text-slate-900">Change Password</h3>
        </div>

        {status && (
          <div
            className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
              status.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{status.msg}</span>
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Current Password *</label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">New Password *</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Confirm New Password *</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 disabled:bg-slate-400 text-white text-xs font-bold shadow-sm transition-colors"
          >
            {isSaving ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
