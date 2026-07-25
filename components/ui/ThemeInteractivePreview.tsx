'use client';

import React from 'react';

interface ThemePreviewProps {
  themeId: string;
  colors: { bg: string; surface: string; primary: string; accent: string };
}

export function ThemeInteractivePreview({ colors }: ThemePreviewProps) {
  return (
    <div
      className="p-3 rounded-xl border border-white/10 space-y-2 select-none overflow-hidden"
      style={{ backgroundColor: colors.bg }}
    >
      {/* Code Snippet Row */}
      <div
        className="p-2 rounded-lg text-[10px] font-mono flex items-center justify-between"
        style={{ backgroundColor: colors.surface }}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: colors.accent }} />
          <span style={{ color: colors.primary }} className="font-bold">
            int
          </span>
          <span className="text-white/90">temp = arr[i];</span>
        </div>
        <span
          className="text-[9px] px-1.5 py-0.5 rounded font-bold"
          style={{ backgroundColor: colors.primary, color: '#ffffff' }}
        >
          ACTIVE
        </span>
      </div>

      {/* Memory Array Bars Row */}
      <div className="flex items-end justify-center gap-1.5 h-12 pt-2">
        <div
          className="flex-1 rounded-md h-[40%] flex items-center justify-center text-[9px] font-mono font-bold text-white/80"
          style={{ backgroundColor: colors.surface, border: `1px solid ${colors.accent}` }}
        >
          12
        </div>
        <div
          className="flex-1 rounded-md h-[80%] flex items-center justify-center text-[9px] font-mono font-bold text-white shadow"
          style={{ backgroundColor: colors.primary }}
        >
          25
        </div>
        <div
          className="flex-1 rounded-md h-[60%] flex items-center justify-center text-[9px] font-mono font-bold text-white/80"
          style={{ backgroundColor: colors.surface, border: `1px solid ${colors.accent}` }}
        >
          18
        </div>
      </div>
    </div>
  );
}
