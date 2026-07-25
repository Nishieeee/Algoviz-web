'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getAllTopics } from '@/lib/topics';
import { IdeWorkbenchPreview } from '@/components/ui/IdeWorkbenchPreview';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'foundations' | 'data_structures' | 'algorithms'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allTopics = getAllTopics();

  const filteredTopics = allTopics.filter((topic) => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch =
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto font-mono text-xs">
      {/* Studio Header & Shortcuts */}
      <section className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight font-sans">
              C++ Code & Memory Studio
            </h1>
            <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono">
              Designed for 1st and 2nd-year CS students at WMSU. Step through execution lines & RAM memory states offline.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <Link
              href="/settings"
              className="px-3 py-1.5 rounded ide-panel hover:bg-[var(--bg-panel-header)] text-[var(--text-primary)] transition-colors flex items-center gap-1.5 border border-[var(--border-color)]"
            >
              <span>⚙ Preferences</span>
            </Link>
          </div>
        </div>

        {/* Debugger Keyboard Shortcuts Toolbar */}
        <div className="p-2.5 rounded ide-panel flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-muted)] font-mono border border-[var(--border-color)]">
          <span className="font-bold text-[var(--syntax-keyword)]">KEYBOARD SHORTCUTS:</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">Space</kbd> Play/Pause</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">F8</kbd> Step Forward</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">F7</kbd> Step Back</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)]">R</kbd> Reset</span>
        </div>

        {/* Live IDE Debugger Workbench Preview */}
        <IdeWorkbenchPreview />
      </section>

      {/* Modules Explorer & Topic List */}
      <section className="space-y-4 pt-4 border-t border-[var(--border-color)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-base md:text-lg font-bold text-[var(--text-primary)] font-sans flex items-center gap-2">
              <span>C++ Topic Modules</span>
              <span className="text-xs px-2 py-0.5 rounded bg-[var(--bg-panel-header)] border border-[var(--border-color)] font-mono text-[var(--syntax-number)]">
                {filteredTopics.length} Files Loaded
              </span>
            </h2>
          </div>

          {/* Filter Search Input */}
          <div className="w-full md:w-64">
            <input
              type="text"
              placeholder="Search filename or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 rounded ide-panel text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary-brand)] transition-colors font-mono"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded ide-panel border border-[var(--border-color)] font-mono select-none">
          {[
            { id: 'all', label: 'All Modules' },
            { id: 'foundations', label: '01_foundations' },
            { id: 'data_structures', label: '02_data_structures' },
            { id: 'algorithms', label: '03_algorithms' },
          ].map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                className={`px-3 py-1.5 rounded text-xs transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--primary-brand)] text-white font-bold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-panel-header)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Topics Table Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="ide-panel p-4 flex flex-col justify-between gap-3 border border-[var(--border-color)] hover:border-[var(--primary-brand)] transition-colors group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[var(--syntax-keyword)]">📄 {topic.filename}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--syntax-type)] capitalize">
                      {topic.difficulty}
                    </span>
                    <span className="text-[10px] text-[var(--syntax-number)] uppercase">
                      {topic.category.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <h3 className="font-sans font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--primary-brand)] transition-colors">
                  {topic.title}
                </h3>

                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed font-sans">{topic.summary}</p>

                <div className="p-2.5 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] text-[11px] text-[var(--text-secondary)] overflow-x-auto">
                  <pre>{topic.codeSnippet}</pre>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)] text-[11px]">
                <span className="text-[var(--text-muted)]">{topic.frames.length} Execution Frames</span>
                <Link
                  href={`/visualization/${topic.id}`}
                  className="px-3 py-1 rounded bg-[var(--primary-brand)] text-white hover:opacity-90 transition-opacity font-bold cursor-pointer inline-flex items-center gap-1"
                >
                  <span>Run Debugger</span>
                  <span>▶</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
