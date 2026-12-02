'use client';

import React from 'react';

export default function LoadingScreen({
  message = 'Loading...',
}: {
  message?: string;
}) {
  return (
    <div className="min-h-[55vh] w-full flex flex-col items-center justify-center gap-3.5 p-4">
      {/* Option 2: Morphing Gold-to-Navy Geometric Cube */}
      <div className="w-11 h-11 border-[3px] animate-sd-morph" />
      <p className="text-xs font-semibold tracking-wide text-[#0F0F30]/80">
        {message}
      </p>
    </div>
  );
}
