'use client';

import React, { useState } from 'react';
import { SettingsProvider } from '@/context/SettingsContext';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { IdeBootSplash } from './ui/IdeBootSplash';
import { IdeShortcutModal } from './ui/IdeShortcutModal';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);

  return (
    <SettingsProvider>
      <div className="flex min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-200">
        {/* First-Visit IDE Compiler Boot Splash Intro */}
        <IdeBootSplash />

        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
          {/* Top IDE Desktop / Mobile Navigation Bar */}
          <header className="ide-header px-4 py-2 flex items-center justify-between sticky top-0 z-40 text-xs font-mono select-none">
            <div className="flex items-center gap-4">
              <span className="font-bold text-[var(--primary-brand)] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                WMSU ALGOVIZ IDE
              </span>

              <nav className="hidden sm:flex items-center gap-3 text-[var(--text-secondary)] text-[11px]">
                <span className="hover:text-[var(--text-primary)] cursor-pointer">File</span>
                <span className="hover:text-[var(--text-primary)] cursor-pointer">Edit</span>
                <span className="hover:text-[var(--text-primary)] cursor-pointer">View</span>
                <span className="text-[var(--syntax-keyword)] font-bold cursor-pointer">Run (Visualizer)</span>
                <button
                  onClick={() => setIsShortcutModalOpen(true)}
                  className="hover:text-[var(--text-primary)] cursor-pointer font-mono text-[11px]"
                >
                  Help (?)
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <span className="px-2 py-0.5 rounded bg-[var(--bg-panel)] border border-[var(--border-color)] text-[var(--text-muted)] hidden sm:inline-block">
                GCC 13.2 [-O0]
              </span>
              <span className="text-[var(--syntax-string)] font-bold text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                100% OFFLINE
              </span>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6 max-w-7xl w-full mx-auto space-y-6">{children}</main>
        </div>

        {/* Mobile Bottom Navigation */}
        <BottomNav />

        {/* Global Keyboard Shortcut Modal */}
        <IdeShortcutModal isOpen={isShortcutModalOpen} onClose={() => setIsShortcutModalOpen(false)} />
      </div>
    </SettingsProvider>
  );
}
