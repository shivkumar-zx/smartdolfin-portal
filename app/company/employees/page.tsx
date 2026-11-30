'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Users, 
  UserPlus, 
  Check, 
  X, 
  Trash2, 
  Building2, 
  ShieldCheck, 
  Mail, 
  Key, 
  Copy, 
  Search,
  Lock,
  BadgeCheck,
  AlertCircle
} from 'lucide-react';
import { INITIAL_USERS, UserSession } from '@/lib/mock-data';

export interface CompanyEmployee extends UserSession {
  employeeBadgeId?: string;
  status: 'ACTIVE' | 'DEACTIVATED';
  allowanceLimit?: number;
  initialPassword?: string;
}

export default function CompanyEmployeesPage() {
  const [currentUser, setCurrentUser] = useState<UserSession>(INITIAL_USERS[1]); // Default to HR (Rajesh Nair)
  const [employees, setEmployees] = useState<CompanyEmployee[]>([
    {
      id: 'emp-101',
      name: 'Suresh Patil',
      email: 'suresh.p@adani.com',
      role: 'EMPLOYEE',
      companyId: 'comp-1',
      companyName: 'Adani Logistics & Ports Ltd',
      department: 'Port Operations',
      employeeBadgeId: 'AD-OPS-104',
      status: 'ACTIVE',
      allowanceLimit: 15000,
    },
    {
      id: 'emp-102',
      name: 'Pooja Iyer',
      email: 'pooja.i@adani.com',
      role: 'EMPLOYEE',
      companyId: 'comp-1',
      companyName: 'Adani Logistics & Ports Ltd',
      department: 'Site Inspection',
      employeeBadgeId: 'AD-HSE-089',
      status: 'ACTIVE',
      allowanceLimit: 12000,
    },
    {
      id: 'emp-103',
      name: 'Manoj Deshmukh',
      email: 'manoj.d@adani.com',
      role: 'EMPLOYEE',
      companyId: 'comp-1',
      companyName: 'Adani Logistics & Ports Ltd',
      department: 'Crane & Rigging',
      employeeBadgeId: 'AD-RIG-220',
      status: 'ACTIVE',
      allowanceLimit: 10000,
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empDept, setEmpDept] = useState('Port Operations');
  const [empBadge, setEmpBadge] = useState('');
  const [empPassword, setEmpPassword] = useState('Worker@2026');
  const [createdEmpDetails, setCreatedEmpDetails] = useState<{
    name: string;
    email: string;
    tempPass: string;
    badge: string;
  } | null>(null);

  // Load active user and employees from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('smartdolf_active_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }

    const savedEmps = localStorage.getItem('smartdolf_company_employees');
    if (savedEmps) {
      try {
        setEmployees(JSON.parse(savedEmps));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const saveEmployees = (updated: CompanyEmployee[]) => {
    setEmployees(updated);
    localStorage.setItem('smartdolf_company_employees', JSON.stringify(updated));
  };

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName || !empEmail) return;

    const newEmp: CompanyEmployee = {
      id: `emp-${Date.now()}`,
      name: empName,
      email: empEmail,
      role: 'EMPLOYEE',
      companyId: currentUser.companyId || 'comp-1',
      companyName: currentUser.companyName || 'Adani Logistics & Ports Ltd',
      department: empDept,
      employeeBadgeId: empBadge || `EMP-${Math.floor(100 + Math.random() * 900)}`,
      status: 'ACTIVE',
      initialPassword: empPassword || 'Worker@2026',
    };

    const updated = [newEmp, ...employees];
    saveEmployees(updated);

    setCreatedEmpDetails({
      name: empName,
      email: empEmail,
      tempPass: empPassword || 'Worker@2026',
      badge: newEmp.employeeBadgeId || 'EMP-100',
    });

    showToast(`Account created for ${empName}! They can now log in.`);

    // Reset inputs
    setEmpName('');
    setEmpEmail('');
    setEmpBadge('');
    setEmpPassword('Worker@2026');
  };

  const handleToggleStatus = (id: string) => {
    const updated = employees.map(emp => {
      if (emp.id === id) {
        const nextStatus: 'ACTIVE' | 'DEACTIVATED' = emp.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE';
        return { ...emp, status: nextStatus };
      }
      return emp;
    });
    saveEmployees(updated);
    showToast(`Employee status updated.`);
  };

  const handleDeleteEmployee = (id: string, name: string) => {
    if (confirm(`Revoke portal access for ${name}?`)) {
      const updated = employees.filter(emp => emp.id !== id);
      saveEmployees(updated);
      showToast(`Employee removed from company portal.`);
    }
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (emp.department && emp.department.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full w-fit mb-1 border border-emerald-200">
            <Building2 className="w-3.5 h-3.5" />
            <span>{currentUser.companyName || 'Adani Logistics'} • HR Administration</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Authorized Employee Accounts</h1>
          <p className="text-xs text-slate-500">
            Create and manage verified employee accounts. Only employees registered here can log into your company's portal.
          </p>
        </div>

        <button
          onClick={() => {
            setCreatedEmpDetails(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          <span>Provision New Employee Account</span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Active Authorized Staff</p>
          <h3 className="text-2xl font-black text-slate-900 mt-2">
            {employees.filter(e => e.status === 'ACTIVE').length} Employees
          </h3>
          <p className="text-[11px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded-md w-fit mt-1">
            Eligible for PPE Requisition
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Corporate Protection</p>
          <h3 className="text-2xl font-black text-indigo-600 mt-2">Whitelisted Only</h3>
          <p className="text-[11px] text-slate-400 mt-1">No unauthorized public logins allowed</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-xs font-semibold text-slate-500">Departments Registered</p>
          <h3 className="text-2xl font-black text-sky-600 mt-2">
            {new Set(employees.map(e => e.department)).size} Departments
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">Operations, Rigging, Safety, HSE</p>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by employee name, email, department..."
            className="pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 w-72 font-medium"
          />
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Showing <strong>{filteredEmployees.length}</strong> registered staff
        </span>
      </div>

      {/* Employee Roster Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Employee Name</th>
                <th className="py-3 px-4">Badge / Staff ID</th>
                <th className="py-3 px-4">Corporate Email</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Access Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs shrink-0">
                        {emp.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-900">{emp.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-slate-600">
                    {emp.employeeBadgeId || 'AD-EMP'}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-700">{emp.email}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-medium text-[11px]">
                      {emp.department}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      emp.status === 'ACTIVE' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {emp.status === 'ACTIVE' ? <BadgeCheck className="w-3 h-3" /> : null}
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-1">
                    <button
                      onClick={() => handleToggleStatus(emp.id)}
                      className="px-2.5 py-1 text-[11px] rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold transition-colors"
                    >
                      {emp.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(emp.id, emp.name)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
                      title="Revoke Access"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Provision Employee Account */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-base text-slate-900">Provision Employee Account</h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {createdEmpDetails ? (
              <div className="space-y-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                  <Check className="w-5 h-5 text-emerald-600" />
                  <span>Employee Account Created!</span>
                </div>
                <p className="text-xs text-emerald-900">
                  Deliver these credentials to <strong>{createdEmpDetails.name}</strong> to enable portal login:
                </p>

                <div className="p-3.5 rounded-xl bg-white border border-emerald-300 space-y-2 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Login Email:</span>
                    <strong className="text-slate-900">{createdEmpDetails.email}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Temporary Password:</span>
                    <strong className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{createdEmpDetails.tempPass}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-bold block">Badge ID:</span>
                    <strong className="text-slate-800">{createdEmpDetails.badge}</strong>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const text = `Smart Dolfin Corporate Portal Access:\nEmployee: ${createdEmpDetails.name}\nEmail: ${createdEmpDetails.email}\nPassword: ${createdEmpDetails.tempPass}\nBadge: ${createdEmpDetails.badge}\nLogin: https://portal.thesmartdolfin.com/login`;
                    navigator.clipboard.writeText(text);
                    alert('Employee credentials copied to clipboard!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy Credentials to Clipboard</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateEmployee} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Employee Full Name *</label>
                  <input
                    type="text"
                    required
                    value={empName}
                    onChange={(e) => setEmpName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    value={empEmail}
                    onChange={(e) => setEmpEmail(e.target.value)}
                    placeholder="e.g. ramesh.k@adani.com"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium"
                  />
                  <p className="text-[10px] text-slate-400">Must belong to your corporate domain.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">Department *</label>
                    <select
                      value={empDept}
                      onChange={(e) => setEmpDept(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-medium bg-white"
                    >
                      <option value="Port Operations">Port Operations</option>
                      <option value="Site Inspection & HSE">Site Inspection & HSE</option>
                      <option value="Crane & Rigging">Crane & Rigging</option>
                      <option value="Marine Dockyard">Marine Dockyard</option>
                      <option value="Logistics & Transport">Logistics & Transport</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-800">Staff Badge ID</label>
                    <input
                      type="text"
                      value={empBadge}
                      onChange={(e) => setEmpBadge(e.target.value)}
                      placeholder="e.g. AD-OPS-330"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-800">Initial Password *</label>
                  <input
                    type="text"
                    required
                    value={empPassword}
                    onChange={(e) => setEmpPassword(e.target.value)}
                    placeholder="Worker@2026"
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-mono font-medium"
                  />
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
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md"
                  >
                    Create Employee Account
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
