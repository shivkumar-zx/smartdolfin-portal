'use client';

import React from 'react';
import { OFFICIAL_LOGO_URL } from '@/lib/mock-data';

export default function LoadingScreen({
  message = 'Loading your workspace...',
}: {
  message?: string;
}) {
  return (
    <div className="min-h-[70vh] w-full flex flex-col items-center justify-center p-6">
      <div className="bg-[#0d1029] text-white rounded-3xl p-10 sm:p-12 shadow-2xl border border-white/10 max-w-sm w-full flex flex-col items-center text-center space-y-6 relative overflow-hidden">
        {/* Soft Gold Glow */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#EABF56]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-[#EABF56]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Spinning Gold Ring around Official Logo */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#EABF56] border-r-[#EABF56] animate-spin" />
          <div className="w-14 h-14 rounded-2xl bg-white/10 p-2 flex items-center justify-center backdrop-blur-xs border border-white/15">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Smart Dolfin"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Brand Text */}
        <div className="space-y-1 relative z-10">
          <h2 className="text-xl font-black tracking-wider text-white uppercase">
            Smart Dolfin
          </h2>
          <p className="text-[11px] font-bold tracking-widest text-[#EABF56] uppercase">
            Corporate B2B Portal
          </p>
        </div>

        {/* Smooth Gold Sliding Bar */}
        <div className="w-full space-y-2 relative z-10">
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-r from-[#EABF56]/40 via-[#EABF56] to-[#EABF56]/40 rounded-full animate-sd-slide" />
          </div>
          <p className="text-xs text-slate-300 font-medium">{message}</p>
        </div>
      </div>
    </div>
  );
}
