'use client';

import React from 'react';

interface DebugConsoleLogProps {
  description: string;
}

export function DebugConsoleLog({ description }: DebugConsoleLogProps) {
  return (
    <div className="bg-[var(--bg-editor)] px-4 py-2.5 border-t border-[var(--border-color)] space-y-1 font-mono text-xs select-none">
      <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
        <span className="font-bold text-[var(--syntax-keyword)] uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          DEBUG CONSOLE OUTPUT
        </span>
        <span className="text-[9px] text-[var(--text-muted)]">stdout (100% Offline)</span>
      </div>
      <div className="p-2 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[11px] font-mono text-[var(--text-primary)] flex items-start gap-2">
        <span className="text-[var(--syntax-keyword)] font-bold font-mono text-[11px] select-none">&gt;</span>
        <p className="leading-snug break-words font-mono text-[11px]">{description}</p>
      </div>
    </div>
  );
}
