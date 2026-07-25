'use client';

import React, { useState, useEffect } from 'react';

const BOOT_LOGS = [
  '[0.00s] Initializing WMSU C++ Compiler Engine (GCC 13.2)...',
  '[0.15s] Allocating RAM Address Inspector (0x7ffd00 - 0x7ffe10)...',
  '[0.35s] Hydrating Local Algorithm Topics & Memory Frames...',
  '[0.55s] Synchronizing Offline localStorage User Settings...',
  '[0.75s] WMSU Algoviz C++ Studio Ready!',
];

export function IdeBootSplash() {
  const [isVisible, setIsVisible] = useState(false);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Check if user already saw splash during this browser session
    const hasSeen = sessionStorage.getItem('wmsu_algoviz_booted');
    if (!hasSeen) {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    // Cycle through boot lines
    if (logIndex < BOOT_LOGS.length - 1) {
      const timer = setTimeout(() => {
        setLogIndex((prev) => prev + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      // Auto dismiss after completion
      const dismissTimer = setTimeout(() => {
        handleDismiss();
      }, 1000);
      return () => clearTimeout(dismissTimer);
    }
  }, [isVisible, logIndex]);

  const handleDismiss = () => {
    try {
      sessionStorage.setItem('wmsu_algoviz_booted', 'true');
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#070D18] text-[var(--text-primary)] font-mono flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-xl p-6 rounded-lg ide-panel border border-[var(--border-color)] space-y-5 shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-[var(--primary-brand)] flex items-center justify-center text-white font-bold text-base shadow">
              W
            </div>
            <div>
              <h2 className="font-extrabold text-sm text-[var(--text-primary)] tracking-tight font-sans">
                WMSU CS Algoviz Studio
              </h2>
              <span className="text-[10px] text-[var(--text-muted)] font-mono">C++ Execution Initialization</span>
            </div>
          </div>

          <button
            onClick={handleDismiss}
            className="px-3 py-1 rounded bg-[var(--bg-panel-header)] hover:bg-[var(--border-color)] text-[var(--text-secondary)] hover:text-white border border-[var(--border-color)] text-xs font-mono cursor-pointer transition-colors"
          >
            Skip (Space)
          </button>
        </div>

        {/* Console Boot Lines */}
        <div className="p-4 rounded bg-[#030712] border border-[var(--border-color)] font-mono text-xs space-y-2 min-h-[160px]">
          {BOOT_LOGS.slice(0, logIndex + 1).map((log, idx) => (
            <div key={idx} className="flex items-center gap-2 text-emerald-400">
              <span className="text-[var(--syntax-keyword)] font-bold">&gt;</span>
              <span>{log}</span>
            </div>
          ))}
        </div>

        {/* Progress Footer */}
        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] pt-1">
          <span>100% Offline Client Engine</span>
          <span className="text-emerald-400 font-bold">
            {Math.round(((logIndex + 1) / BOOT_LOGS.length) * 100)}% Initialized
          </span>
        </div>
      </div>
    </div>
  );
}
