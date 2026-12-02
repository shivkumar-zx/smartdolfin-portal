'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Users,
  Plus,
  Check,
  X,
  Mail,
  Copy,
  Globe,
  Trash2,
  Lock,
  Key,
} from 'lucide-react';
import { Company, UserSession } from '@/lib/mock-data';
import { formatINR, getPortalLoginUrl } from '@/lib/utils';
import { getActiveUser } from '@/lib/portal-store';
import LoadingScreen from '@/components/LoadingScreen';

export default function CompaniesDirectoryPage() {
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<Company | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Company | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('Safety@2026');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [newCompanyName, setNewCompanyName] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newCompanyEmail, setNewCompanyEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('Safety@2026');
  const [newAllowedDomain, setNewAllowedDomain] = useState('');
  const [createdCompanyAccount, setCreatedCompanyAccount] = useState<{
    companyName: string;
    adminName: string;
    adminEmail: string;
    tempPass: string;
    inviteLink: string;
    domain: string;
  } | null>(null);

  const loadCompanies = async () => {
    try {
      const res = await fetch('/api/companies');
      const data = await res.json();
      if (res.ok && data.companies) {
        setCompanies(data.companies);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setCurrentUser(getActiveUser());
    loadCompanies();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCreateCompanyAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newCompanyEmail || !newAdminName) return;

    const tempPass = newAdminPassword || 'Safety@2026';

    try {
      const res = await fetch('/api/companies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCompanyName,
          adminName: newAdminName,
          contactEmail: newCompanyEmail,
          password: tempPass,
          allowedDomain: newAllowedDomain,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to create company account.');
        return;
      }

      setCompanies((prev) => [data.company, ...prev]);

      setCreatedCompanyAccount({
        companyName: data.company.name,
        adminName: data.company.adminName,
        adminEmail: data.company.contactEmail,
        tempPass,
        inviteLink: getPortalLoginUrl(),
        domain: data.company.allowedDomain,
      });

      showToast(`Company account for "${data.company.name}" saved to Supabase!`);
      setNewCompanyName('');
      setNewAdminName('');
      setNewCompanyEmail('');
      setNewAdminPassword('Safety@2026');
      setNewAllowedDomain('');
    } catch {
      showToast('Network error while creating company.');
    }
  };

  const handleConfirmDeleteCompany = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/companies?id=${encodeURIComponent(deleteTarget.id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setCompanies((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      showToast(`Company "${deleteTarget.name}" removed.`);
    }
    setDeleteTarget(null);
  };

  if (currentUser && currentUser.role !== 'SUPER_ADMIN') {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <Lock className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="text-lg font-extrabold text-slate-900">Super Admin Access Only</h2>
        <p className="text-xs text-slate-500">
          Only Smart Dolfin Super Admin can provision or manage corporate client accounts.
        </p>
        <Link
          href="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
        >
          Switch Account
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2 text-xs font-semibold">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-indigo-200">
            <Users className="w-3.5 h-3.5" />
            <span>Corporate Account Provisioning • Super Admin</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Corporate Client Accounts
          </h1>
          <p className="text-xs text-slate-500">
            Create and issue dedicated portal accounts for partner corporations. Send these credentials so they can log in and create employee accounts.
          </p>
        </div>

        <button
          onClick={() => {
            setCreatedCompanyAccount(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Company</span>
        </button>
      </div>

      {/* Loading, Empty State, or Directory Grid */}
      {isLoading ? (
        <LoadingScreen message="Loading corporate accounts..." />
      ) : companies.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-4">
          <Building2 className="w-12 h-12 text-indigo-400 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-900">No Company Accounts Yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Create your first corporate client account. Once created, you can sign in with that company’s email and password to add employees and test approvals.
            </p>
          </div>
          <button
            onClick={() => {
              setCreatedCompanyAccount(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Create First Company Account</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companies.map((comp) => (
            <div
              key={comp.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold border border-indigo-100">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {comp.status}
                    </span>
                    <button
                      onClick={() => {
                        setResetTarget(comp);
                        setResetPasswordValue('Safety@2026');
                      }}
                      className="p-1 text-slate-400 hover:text-indigo-600 rounded transition-colors"
                      title="Reset HR Admin Password"
                    >
                      <Key className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(comp)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                      title="Delete Company"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-slate-900">{comp.name}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">workspace: /{comp.slug}</p>
                  <p className="text-xs font-medium text-slate-600 mt-1">
                    HR Lead: <strong className="text-slate-800">{comp.adminName}</strong>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium">Authorized Staff</p>
                    <p className="text-sm font-extrabold text-slate-800">
                      {comp.employeeCount} Members
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-medium">Approved Spend</p>
                    <p className="text-sm font-extrabold text-slate-800">
                      {formatINR(comp.totalSpend)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5 truncate">
                  <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{comp.contactEmail}</span>
                </div>
                <div className="flex items-center gap-1.5 text-indigo-700 font-semibold">
                  <Globe className="w-3 h-3 shrink-0" />
                  <span>Domain: {comp.allowedDomain}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Create Company Account */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-base text-slate-900">
                  Provision Corporate Account
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {createdCompanyAccount ? (
              <div className="space-y-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span>Account Successfully Provisioned!</span>
                </div>
                <p className="text-xs text-emerald-900">
                  Use or send these exact credentials to log in as{' '}
                  <strong>{createdCompanyAccount.companyName}</strong> HR Admin:
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-emerald-300 space-y-2 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">
                      HR Admin Email:
                    </span>
                    <strong className="text-slate-900">{createdCompanyAccount.adminEmail}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">
                      Password:
                    </span>
                    <strong className="text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      {createdCompanyAccount.tempPass}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">
                      Allowed Employee Domain:
                    </span>
                    <strong className="text-slate-800">{createdCompanyAccount.domain}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">
                      Portal Login URL:
                    </span>
                    <span className="text-sky-600 break-all select-all">
                      {createdCompanyAccount.inviteLink}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const text = `Smart Dolfin Corporate Portal Access Details:\nCompany: ${createdCompanyAccount.companyName}\nAdmin: ${createdCompanyAccount.adminName}\nEmail: ${createdCompanyAccount.adminEmail}\nPassword: ${createdCompanyAccount.tempPass}\nPortal Login: ${createdCompanyAccount.inviteLink}`;
                    navigator.clipboard.writeText(text);
                    showToast('Login details copied to clipboard!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Login Credentials to Clipboard</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateCompanyAccount} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Company Legal Name *</label>
                  <input
                    type="text"
                    required
                    value={newCompanyName}
                    onChange={(e) => setNewCompanyName(e.target.value)}
                    placeholder="e.g. Reliance Marine / Mahindra Logistics"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">
                      HR / Owner Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="e.g. Vikram Mehta"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">
                      HR Admin Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={newCompanyEmail}
                      onChange={(e) => setNewCompanyEmail(e.target.value)}
                      placeholder="e.g. hr@company.com"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">Login Password *</label>
                    <input
                      type="text"
                      required
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder="Safety@2026"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">
                      Allowed Email Domain
                    </label>
                    <input
                      type="text"
                      value={newAllowedDomain}
                      onChange={(e) => setNewAllowedDomain(e.target.value)}
                      placeholder="e.g. @company.com"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-medium"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md"
                  >
                    Create Company Account
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal: Reset Company Admin Password */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-sm text-slate-900">
                  Reset Password: {resetTarget.name}
                </h3>
              </div>
              <button
                onClick={() => setResetTarget(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Set a new login password for HR Admin <strong>{resetTarget.contactEmail}</strong>.
            </p>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await fetch('/api/auth/password', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    adminReset: true,
                    companyId: resetTarget.id,
                    newPassword: resetPasswordValue,
                  }),
                });
                if (res.ok) {
                  showToast(`Password reset for ${resetTarget.contactEmail}!`);
                  setResetTarget(null);
                } else {
                  const data = await res.json();
                  alert(data.error || 'Failed to reset password.');
                }
              }}
              className="space-y-4"
            >
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-800">New Password *</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={resetPasswordValue}
                  onChange={(e) => setResetPasswordValue(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setResetTarget(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                >
                  Save New Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Company Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-center">
            <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-extrabold text-base text-slate-900">Remove Company?</h3>
              <p className="text-xs text-slate-500">
                Are you sure you want to remove <strong className="text-slate-800">{deleteTarget.name}</strong>? All its employees and order access will be removed.
              </p>
            </div>
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteCompany}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-sm"
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
