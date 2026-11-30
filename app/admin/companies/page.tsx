'use client';

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  Plus, 
  Check, 
  X, 
  ExternalLink, 
  Mail, 
  Copy,
  TrendingUp,
  ShieldCheck,
  Key,
  Globe,
  Lock,
  Trash2
} from 'lucide-react';
import { INITIAL_COMPANIES, Company } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';

export interface CompanyWithAccount extends Company {
  adminName?: string;
  allowedDomain?: string;
  initialPassword?: string;
}

export default function CompaniesDirectoryPage() {
  const [companies, setCompanies] = useState<CompanyWithAccount[]>(INITIAL_COMPANIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states for new company account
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

  // Sync from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('smartdolf_companies');
    if (saved) {
      try {
        setCompanies(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const saveCompanies = (updated: CompanyWithAccount[]) => {
    setCompanies(updated);
    localStorage.setItem('smartdolf_companies', JSON.stringify(updated));
  };

  const handleCreateCompanyAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newCompanyEmail || !newAdminName) return;

    const slug = newCompanyName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
    const domain = newAllowedDomain || (newCompanyEmail.includes('@') ? '@' + newCompanyEmail.split('@')[1] : '@company.com');
    const tempPass = newAdminPassword || 'Welcome@2026';

    const newComp: CompanyWithAccount = {
      id: `comp-${Date.now()}`,
      name: newCompanyName,
      slug,
      contactEmail: newCompanyEmail,
      adminName: newAdminName,
      allowedDomain: domain,
      initialPassword: tempPass,
      employeeCount: 1,
      totalSpend: 0,
      status: 'ACTIVE',
    };

    const updated = [newComp, ...companies];
    saveCompanies(updated);

    // Also register user into mock users store
    const newUser = {
      id: `user-admin-${Date.now()}`,
      name: newAdminName,
      email: newCompanyEmail,
      role: 'COMPANY_ADMIN',
      companyId: newComp.id,
      companyName: newComp.name,
      department: 'Corporate HR & Administration',
    };
    const savedUsers = JSON.parse(localStorage.getItem('smartdolf_users') || '[]');
    localStorage.setItem('smartdolf_users', JSON.stringify([newUser, ...savedUsers]));

    const invite = `https://portal.thesmartdolfin.com/login?company=${slug}`;
    setCreatedCompanyAccount({
      companyName: newCompanyName,
      adminName: newAdminName,
      adminEmail: newCompanyEmail,
      tempPass,
      inviteLink: invite,
      domain,
    });

    showToast(`Company account for "${newCompanyName}" created successfully!`);

    // Reset inputs
    setNewCompanyName('');
    setNewAdminName('');
    setNewCompanyEmail('');
    setNewAdminPassword('Safety@2026');
    setNewAllowedDomain('');
  };

  const handleDeleteCompany = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name} and revoke company portal access?`)) {
      const updated = companies.filter(c => c.id !== id);
      saveCompanies(updated);
      showToast(`Company account removed.`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2 text-xs font-semibold animate-fade-in">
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
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Corporate Client Accounts</h1>
          <p className="text-xs text-slate-500">
            Create and issue dedicated portal accounts for partner corporations. Set primary HR Admin credentials and restrict email domains.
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
          <span>Provision New Company Account</span>
        </button>
      </div>

      {/* Directory Grid */}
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
                    onClick={() => handleDeleteCompany(comp.id, comp.name)}
                    className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                    title="Delete Account"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-base text-slate-900">{comp.name}</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">workspace: /{comp.slug}</p>
                {comp.adminName && (
                  <p className="text-xs font-medium text-slate-600 mt-1">HR Lead: <strong className="text-slate-800">{comp.adminName}</strong></p>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 font-medium">Authorized Staff</p>
                  <p className="text-sm font-extrabold text-slate-800">{comp.employeeCount} Members</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium">Total Spend (INR)</p>
                  <p className="text-sm font-extrabold text-slate-800">{formatINR(comp.totalSpend)}</p>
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
                <span>Domain: {comp.allowedDomain || '@' + comp.contactEmail.split('@')[1]}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create Company Account */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                <h3 className="font-extrabold text-base text-slate-900">Provision Corporate Account</h3>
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
                  Here are the generated login credentials for the corporate HR admin of <strong>{createdCompanyAccount.companyName}</strong>:
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-emerald-300 space-y-2 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">HR Admin Email:</span>
                    <strong className="text-slate-900">{createdCompanyAccount.adminEmail}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Temporary Password:</span>
                    <strong className="text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">{createdCompanyAccount.tempPass}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Allowed Employee Domain:</span>
                    <strong className="text-slate-800">{createdCompanyAccount.domain}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Portal Login URL:</span>
                    <span className="text-sky-600 break-all select-all">{createdCompanyAccount.inviteLink}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const text = `Smart Dolfin Corporate Portal Access Details:\nCompany: ${createdCompanyAccount.companyName}\nAdmin: ${createdCompanyAccount.adminName}\nEmail: ${createdCompanyAccount.adminEmail}\nPassword: ${createdCompanyAccount.tempPass}\nPortal Link: ${createdCompanyAccount.inviteLink}`;
                    navigator.clipboard.writeText(text);
                    alert('Credentials copied to clipboard!');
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
                    placeholder="e.g. Larsen & Toubro / Mahindra Logistics"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">HR / Procurement Head Name *</label>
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
                    <label className="text-xs font-bold text-slate-800">Primary Contact Email *</label>
                    <input
                      type="email"
                      required
                      value={newCompanyEmail}
                      onChange={(e) => setNewCompanyEmail(e.target.value)}
                      placeholder="e.g. vikram.m@lntecc.com"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">Initial Password *</label>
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
                    <label className="text-xs font-bold text-slate-800">Allowed Email Domain</label>
                    <input
                      type="text"
                      value={newAllowedDomain}
                      onChange={(e) => setNewAllowedDomain(e.target.value)}
                      placeholder="e.g. @lntecc.com"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-medium"
                    />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400">
                  Only employees with this email domain will be authorized to log in under this corporate portal.
                </p>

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
    </div>
  );
}
