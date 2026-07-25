'use client';

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-8 max-w-5xl">
      {/* Hero Banner */}
      <div className="p-6 md:p-10 rounded-2xl glass-panel border border-[var(--border)] relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary)] opacity-10 blur-3xl rounded-full pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary-glow)] border border-[var(--primary)] text-[var(--primary)] text-xs font-semibold">
          <span>WMSU Computer Science</span>
          <span>•</span>
          <span>100% Offline Visualizer</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-[var(--text-main)]">
          Master C++ Concepts & Algorithms Visually
        </h1>
        <p className="text-base text-[var(--text-muted)] max-w-2xl leading-relaxed">
          Interactive step-by-step code and memory visualizer designed for 1st and 2nd-year CS students.
          Understand variables, sorting algorithms, and data structures at your own pace.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/settings"
            className="px-5 py-3 rounded-xl font-bold text-sm bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] transition-all shadow-lg glow-primary flex items-center gap-2"
          >
            <span>Configure Theme & Settings</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Modules Overview */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[var(--text-main)]">Learning Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl glass-panel border border-[var(--border)] space-y-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="font-bold text-base text-[var(--text-main)]">Foundations</h3>
            <p className="text-xs text-[var(--text-muted)]">Variables, data types, variable swapping, and control structures.</p>
          </div>

          <div className="p-5 rounded-xl glass-panel border border-[var(--border)] space-y-2">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="font-bold text-base text-[var(--text-main)]">Data Structures</h3>
            <p className="text-xs text-[var(--text-muted)]">Arrays, traversal, linked lists, stacks, and queues visual memory representations.</p>
          </div>

          <div className="p-5 rounded-xl glass-panel border border-[var(--border)] space-y-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="font-bold text-base text-[var(--text-main)]">Algorithms</h3>
            <p className="text-xs text-[var(--text-muted)]">Bubble Sort, Selection Sort, Binary Search step-by-step animations.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
