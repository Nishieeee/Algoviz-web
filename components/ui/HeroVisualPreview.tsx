'use client';

import React, { useState, useEffect } from 'react';
import { Badge } from './Badge';

interface FrameState {
  line: number;
  description: string;
  array: { val: number; state: 'default' | 'comparing' | 'swapping' | 'sorted' }[];
  pointers: { name: string; idx: number }[];
}

const SAMPLE_FRAMES: FrameState[] = [
  {
    line: 3,
    description: 'Comparing elements arr[i] (25) and arr[i+1] (12)',
    array: [
      { val: 25, state: 'comparing' },
      { val: 12, state: 'comparing' },
      { val: 48, state: 'default' },
      { val: 33, state: 'default' },
      { val: 8, state: 'default' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 4,
    description: 'arr[i] > arr[i+1], swapping 25 and 12 in memory',
    array: [
      { val: 12, state: 'swapping' },
      { val: 25, state: 'swapping' },
      { val: 48, state: 'default' },
      { val: 33, state: 'default' },
      { val: 8, state: 'default' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 3,
    description: 'Comparing elements arr[i] (48) and arr[i+1] (33)',
    array: [
      { val: 12, state: 'default' },
      { val: 25, state: 'default' },
      { val: 48, state: 'comparing' },
      { val: 33, state: 'comparing' },
      { val: 8, state: 'default' },
    ],
    pointers: [{ name: 'i', idx: 2 }, { name: 'i+1', idx: 3 }],
  },
  {
    line: 6,
    description: 'Pass completed! Element 48 is now in its sorted position',
    array: [
      { val: 12, state: 'sorted' },
      { val: 25, state: 'sorted' },
      { val: 33, state: 'sorted' },
      { val: 8, state: 'sorted' },
      { val: 48, state: 'sorted' },
    ],
    pointers: [{ name: 'done', idx: 4 }],
  },
];

const CODE_SNIPPET = [
  'void bubbleSort(int arr[], int n) {',
  '  for (int i = 0; i < n - 1; i++) {',
  '    if (arr[i] > arr[i + 1]) {',
  '      swap(arr[i], arr[i + 1]);',
  '    }',
  '  }',
  '}',
];

export function HeroVisualPreview() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % SAMPLE_FRAMES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentFrame = SAMPLE_FRAMES[frameIdx];

  return (
    <div className="w-full rounded-2xl glass-panel border border-[var(--border)] overflow-hidden shadow-2xl transition-all duration-300">
      {/* Visualizer Top Bar */}
      <div className="px-4 py-3 bg-[var(--surface-card)] border-b border-[var(--border)] flex items-center justify-between flex-wrap gap-2 select-none">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-mono text-[var(--text-muted)] ml-2 flex items-center gap-1.5">
            <span className="text-[var(--primary)] font-bold">C++</span> bubble_sort.cpp
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="primary" pulse={isPlaying} size="sm">
            {isPlaying ? 'LIVE SIMULATION' : 'PAUSED'}
          </Badge>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[var(--surface-hover)] hover:bg-[var(--border)] text-[var(--text-main)] transition-colors cursor-pointer"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      {/* Dual Panel Split: Code + Visual Memory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
        {/* Left: C++ Code Viewer */}
        <div className="lg:col-span-6 bg-[var(--code-bg)] p-4 font-mono text-xs overflow-x-auto">
          <div className="flex items-center justify-between text-[var(--text-subtle)] pb-2 mb-2 border-b border-white/5 font-sans text-[11px]">
            <span>SOURCE CODE</span>
            <span>Line {currentFrame.line} Active</span>
          </div>

          <div className="space-y-1">
            {CODE_SNIPPET.map((line, idx) => {
              const lineNum = idx + 1;
              const isActive = lineNum === currentFrame.line;
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-3 px-2 py-1 rounded transition-all duration-300 ${
                    isActive ? 'code-line-highlight text-white font-bold' : 'text-[var(--text-muted)] opacity-80'
                  }`}
                >
                  <span className={`w-4 text-right select-none ${isActive ? 'text-[var(--accent)] font-bold' : 'text-[var(--text-subtle)]'}`}>
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Array Memory Visualizer */}
        <div className="lg:col-span-6 p-4 md:p-6 bg-[var(--surface)] flex flex-col justify-between space-y-6">
          {/* Step Explanation Header */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--accent)]">STEP {frameIdx + 1} OF {SAMPLE_FRAMES.length}</span>
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">Memory Address: 0x7fff5fbff0</span>
            </div>
            <p className="text-xs md:text-sm font-semibold text-[var(--text-main)] leading-snug">
              {currentFrame.description}
            </p>
          </div>

          {/* Memory Array Bars Visualizer */}
          <div className="space-y-3">
            <span className="text-[11px] font-bold text-[var(--text-subtle)] uppercase tracking-wider block">
              RAM Array Memory State
            </span>

            <div className="flex items-end justify-center gap-2 md:gap-3 h-32 pt-4 px-2">
              {currentFrame.array.map((item, idx) => {
                const heightPercent = Math.max(25, (item.val / 50) * 100);
                const pointer = currentFrame.pointers.find((p) => p.idx === idx);

                let stateClass = 'border-[var(--border)] bg-[var(--surface-card)] text-[var(--text-main)]';
                if (item.state === 'comparing') stateClass = 'node-state-comparing';
                if (item.state === 'swapping') stateClass = 'node-state-swapping';
                if (item.state === 'sorted') stateClass = 'node-state-sorted';

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 max-w-[56px] h-full justify-end group">
                    {/* Pointer Badge */}
                    <div className="h-5 flex items-center justify-center">
                      {pointer && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[var(--primary)] text-white shadow-sm animate-bounce">
                          {pointer.name}
                        </span>
                      )}
                    </div>

                    {/* Array Element Bar */}
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className={`w-full rounded-xl border-2 flex flex-col items-center justify-center font-mono font-bold text-xs md:text-sm shadow-md transition-all duration-300 ${stateClass}`}
                    >
                      <span>{item.val}</span>
                    </div>

                    {/* Index Label */}
                    <span className="text-[10px] font-mono text-[var(--text-subtle)]">[ {idx} ]</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stepper Dots */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {SAMPLE_FRAMES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setFrameIdx(idx);
                  setIsPlaying(false);
                }}
                aria-label={`Jump to frame ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === frameIdx ? 'w-6 bg-[var(--primary)]' : 'w-2 bg-[var(--border)] hover:bg-[var(--text-muted)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
