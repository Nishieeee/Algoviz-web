'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSettings } from '@/context/SettingsContext';

export function Sidebar() {
  const pathname = usePathname();
  const { settings, setTheme } = useSettings();

  const navItems = [
    {
      label: 'Workspace Explorer',
      href: '/',
      icon: '📂',
    },
    {
      label: 'IDE Settings & Themes',
      href: '/settings',
      icon: '⚙️',
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 ide-panel min-h-screen p-3 select-none sticky top-0 h-screen overflow-y-auto rounded-none border-r border-[var(--border-color)]">
      {/* IDE Studio Header */}
      <div className="flex items-center gap-2.5 px-2 py-3 mb-3 border-b border-[var(--border-color)]">
        <div className="w-8 h-8 rounded bg-[var(--primary-brand)] text-white font-mono font-bold flex items-center justify-center text-sm shadow">
          C++
        </div>
        <div>
          <h1 className="font-extrabold text-sm tracking-tight text-[var(--text-primary)] leading-none">
            WMSU Algoviz
          </h1>
          <p className="text-[10px] text-[var(--text-muted)] font-mono mt-1">C++ Execution Workbench</p>
        </div>
      </div>

      {/* Explorer Navigation Tree */}
      <nav className="flex-1 space-y-1">
        <span className="px-2 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1">
          PROJECT EXPLORER
        </span>

        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 rounded font-mono text-xs transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[var(--bg-panel-header)] text-[var(--text-primary)] font-bold border-l-2 border-[var(--primary-brand)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-panel-header)] hover:text-[var(--text-primary)]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-brand)]" />}
            </Link>
          );
        })}

        {/* Tree Directory Highlights */}
        <div className="pt-3 space-y-1 font-mono text-[11px] text-[var(--text-muted)] px-2">
          <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase block mb-1">C++ MODULE TREE</span>
          <div className="pl-2 border-l border-[var(--border-color)] space-y-1">
            <div className="text-[var(--text-secondary)]">📁 01_foundations</div>
            <Link href="/visualization/variables_and_types" className="pl-3 text-[var(--text-muted)] hover:text-[var(--primary-brand)] block transition-colors">
              📄 variables.cpp
            </Link>

            <div className="text-[var(--text-secondary)]">📁 02_data_structures</div>
            <Link href="/visualization/array_traversal" className="pl-3 text-[var(--text-muted)] hover:text-[var(--primary-brand)] block transition-colors">
              📄 array_mem.cpp
            </Link>

            <div className="text-[var(--text-secondary)]">📁 03_algorithms</div>
            <Link href="/visualization/bubble_sort" className="pl-3 text-[var(--syntax-keyword)] font-semibold hover:text-[var(--primary-brand)] block transition-colors">
              📄 bubble_sort.cpp
            </Link>
            <Link href="/visualization/selection_sort" className="pl-3 text-[var(--text-muted)] hover:text-[var(--primary-brand)] block transition-colors">
              📄 selection_sort.cpp
            </Link>
          </div>
        </div>

      </nav>

      {/* Footer IDE Status */}
      <div className="pt-3 border-t border-[var(--border-color)] space-y-2 px-1 text-[11px] font-mono">
        <div className="flex items-center justify-between">
          <span className="text-[var(--text-muted)] text-[10px]">THEME:</span>
          <span className="text-[var(--syntax-keyword)] font-bold text-[10px] capitalize">{settings.activeVariant}</span>
        </div>

        <div className="grid grid-cols-6 gap-1">
          {(['wmsu', 'default', 'dark', 'cyberpunk', 'dracula', 'emerald'] as const).map((variant) => (
            <button
              key={variant}
              onClick={() => setTheme(variant)}
              title={`Switch to ${variant}`}
              className={`h-4 rounded border transition-transform cursor-pointer ${
                settings.activeVariant === variant ? 'ring-1 ring-white scale-110' : 'opacity-70 hover:opacity-100'
              }`}
              style={{
                backgroundColor:
                  variant === 'wmsu'
                    ? '#059669'
                    : variant === 'default'
                    ? '#3574f0'
                    : variant === 'dark'
                    ? '#7aa2f7'
                    : variant === 'cyberpunk'
                    ? '#ff007f'
                    : variant === 'dracula'
                    ? '#ff79c6'
                    : '#2dd4bf',
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] pt-1">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            100% Offline
          </span>
          <span>v1.0.0</span>
        </div>
      </div>
    </aside>
  );
}
