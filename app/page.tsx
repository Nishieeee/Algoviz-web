'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { IdeWorkbenchPreview } from '@/components/ui/IdeWorkbenchPreview';

interface TopicItem {
  id: string;
  filename: string;
  title: string;
  category: 'foundations' | 'data_structures' | 'algorithms';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeComplexity: string;
  spaceComplexity: string;
  description: string;
  framesCount: number;
  codePreview: string;
}

const TOPICS_DATA: TopicItem[] = [
  {
    id: 'variables_and_types',
    filename: '01_swap_vars.cpp',
    title: 'Variables & Value Swapping',
    category: 'foundations',
    difficulty: 'Beginner',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    description: 'Understand C++ variable memory allocation, temp registers, and value swapping.',
    framesCount: 5,
    codePreview: 'int temp = a;\na = b;\nb = temp;',
  },
  {
    id: 'array_traversal',
    filename: '02_array_traverse.cpp',
    title: 'Array Traversal & Memory Layout',
    category: 'data_structures',
    difficulty: 'Beginner',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    description: 'Visualize contiguous RAM address offsets, index pointers, and loop iterations.',
    framesCount: 6,
    codePreview: 'for (int i = 0; i < n; i++) {\n    std::cout << arr[i] << " ";\n}',
  },
  {
    id: 'bubble_sort',
    filename: '03_bubble_sort.cpp',
    title: 'Bubble Sort Algorithm',
    category: 'algorithms',
    difficulty: 'Intermediate',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    description: 'Watch adjacent elements compare and swap RAM slots until array is completely sorted.',
    framesCount: 12,
    codePreview: 'if (arr[i] > arr[i + 1]) {\n    std::swap(arr[i], arr[i + 1]);\n}',
  },
  {
    id: 'selection_sort',
    filename: '04_selection_sort.cpp',
    title: 'Selection Sort Algorithm',
    category: 'algorithms',
    difficulty: 'Intermediate',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    description: 'Track minimum element pointers and lock sorted positions step-by-step.',
    framesCount: 10,
    codePreview: 'int min_idx = i;\nfor (int j = i + 1; j < n; j++) ...',
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'foundations' | 'data_structures' | 'algorithms'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = TOPICS_DATA.filter((topic) => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch =
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchQuery.toLowerCase());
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
                {filteredTopics.length} Files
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
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--syntax-type)]">
                      {topic.difficulty}
                    </span>
                    <span className="text-[10px] text-[var(--syntax-number)]">
                      {topic.timeComplexity} | {topic.spaceComplexity}
                    </span>
                  </div>
                </div>

                <h3 className="font-sans font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--primary-brand)] transition-colors">
                  {topic.title}
                </h3>

                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed font-sans">{topic.description}</p>

                <div className="p-2.5 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] text-[11px] text-[var(--text-secondary)] overflow-x-auto">
                  <pre>{topic.codePreview}</pre>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)] text-[11px]">
                <span className="text-[var(--text-muted)]">{topic.framesCount} Execution Frames</span>
                <button
                  onClick={() => alert(`Launching C++ Visualizer Debugger for ${topic.filename}`)}
                  className="px-3 py-1 rounded bg-[var(--primary-brand)] text-white hover:opacity-90 transition-opacity font-bold cursor-pointer"
                >
                  Run Debugger ▶
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
