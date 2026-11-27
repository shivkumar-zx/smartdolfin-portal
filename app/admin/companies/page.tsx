'use client';

import React, { useState } from 'react';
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
  ShieldCheck
} from 'lucide-react';
import { INITIAL_COMPANIES, Company } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';

export default function CompaniesDirectoryPage() {
  const [companies, setCompanies] = useState<Company[]>(INITIAL_COMPANIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyEmail, setNewCompanyEmail] = useState('');
  const [generatedInvite, setGeneratedInvite] = useState<string | null>(null);

  const handleCreateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newCompanyEmail) return;

    const slug = newCompanyName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const newComp: Company = {
      id: `comp-${Date.now()}`,
      name: newCompanyName,
      slug,
      contactEmail: newCompanyEmail,
      employeeCount: 1,
      totalSpend: 0,
      status: 'ACTIVE',
    };

    setCompanies([newComp, ...companies]);
    setGeneratedInvite(`https://portal.thesmartdolfin.com/invite?company=${slug}&token=inv_${Math.random().toString(36).substring(7)}`);
    setNewCompanyName('');
    setNewCompanyEmail('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-indigo-200">
            <Users className="w-3.5 h-3.5" />
            <span>Multi-Tenant Management</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Corporate Client Directory</h1>
          <p className="text-xs text-slate-500">
            Onboard new partner companies and configure their private corporate spaces and admin invite links.
          </p>
        </div>

        <button
          onClick={() => {
            setGeneratedInvite(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Onboard New Company</span>
        </button>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {companies.map((comp) => (
          <div 
            key={comp.id} 
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs hover:shadow-md transition-shadow space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {comp.status}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-base text-slate-900">{comp.name}</h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">slug: {comp.slug}</p>
            </div>

            <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-slate-400 font-medium">Enrolled Staff</p>
                <p className="text-sm font-extrabold text-slate-800">{comp.employeeCount} Members</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-medium">Total Spend</p>
                <p className="text-sm font-extrabold text-slate-800">{formatINR(comp.totalSpend)}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-1.5 truncate">
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{comp.contactEmail}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Onboard Company Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-base text-slate-900">Onboard Corporate Client</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {generatedInvite ? (
              <div className="space-y-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                <div className="flex items-center gap-2 font-bold text-xs">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Company Onboarded Successfully!</span>
                </div>
                <p className="text-xs text-emerald-800">
                  Share this secure corporate invite link with the company HR/owner to complete registration:
                </p>
                <div className="p-2 rounded bg-white border border-emerald-300 font-mono text-[11px] break-all select-all">
                  {generatedInvite}
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedInvite);
                    alert('Invite link copied to clipboard!');
                  }}
                  className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Invite Link</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateCompany} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Company Legal Name</label>
                  <input
                    type="text"
                    required
                    value={newCompanyName}
                    onChange={(e) => setNewCompanyName(e.target.value)}
                    placeholder="e.g. Tata Consultancy Services / Zomato"
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">Primary Contact / HR Email</label>
                  <input
                    type="email"
                    required
                    value={newCompanyEmail}
                    onChange={(e) => setNewCompanyEmail(e.target.value)}
                    placeholder="e.g. hr@company.com"
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                  >
                    Generate Invite Link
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
