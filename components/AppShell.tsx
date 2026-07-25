'use client';

import React from 'react';
import { SettingsProvider } from '@/context/SettingsContext';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SettingsProvider>
      <div className="flex min-h-screen bg-[var(--background)] text-[var(--text-main)] transition-colors duration-300">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
          {/* Top Mobile Header */}
          <header className="md:hidden glass-panel border-b border-[var(--border)] px-4 py-3 flex items-center justify-between sticky top-0 z-40">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white font-bold text-sm shadow">
                W
              </div>
              <span className="font-extrabold text-sm tracking-tight text-[var(--text-main)]">WMSU Algoviz</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Offline</span>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">{children}</main>
        </div>

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>
    </SettingsProvider>
  );
}
