'use client';

import React from 'react';
import { OFFICIAL_LOGO_URL } from '@/lib/mock-data';

export default function LoadingScreen({
  message = 'Loading...',
}: {
  message?: string;
}) {
  return (
    <div className="min-h-[55vh] w-full flex items-center justify-center p-4">
      <div className="inline-flex items-center gap-3.5 px-5 py-3 rounded-full bg-white/95 backdrop-blur-md shadow-xl border border-slate-200/80">
        {/* Compact Dual-Arc Orbiting Ring + Logo */}
        <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
          <div className="absolute inset-0 rounded-full border-2 border-slate-100" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#EABF56] border-r-[#EABF56] animate-spin" />
          <div
            className="absolute inset-1 rounded-full border-2 border-transparent border-b-[#0F0F30] animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '1.2s' }}
          />
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Smart Dolfin"
            className="w-5 h-5 object-contain relative z-10"
          />
        </div>

        {/* Compact Brand + Status */}
        <div className="pr-1 leading-tight">
          <p className="text-xs font-extrabold tracking-wide text-[#0F0F30] uppercase">
            Smart Dolfin
          </p>
          <p className="text-[11px] text-[#666666] font-medium">{message}</p>
        </div>
      </div>
    </div>
  );
}
