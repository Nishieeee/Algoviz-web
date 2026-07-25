'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface FrameState {
  line: number;
  description: string;
  variables: { name: string; type: string; val: string; addr: string }[];
  memory: { val: number; state: 'default' | 'comparing' | 'swapping' | 'sorted'; addr: string }[];
  pointers: { name: string; idx: number }[];
}

const IDE_FRAMES: FrameState[] = [
  {
    line: 3,
    description: 'Pass 1: Comparing arr[0] (25) and arr[1] (12) at memory slots 0x7ffe00 and 0x7ffe04',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '0', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '25', addr: '0x7ffe00' },
      { name: 'arr[i+1]', type: 'int', val: '12', addr: '0x7ffe04' },
    ],
    memory: [
      { val: 25, state: 'comparing', addr: '0x7ffe00' },
      { val: 12, state: 'comparing', addr: '0x7ffe04' },
      { val: 48, state: 'default', addr: '0x7ffe08' },
      { val: 33, state: 'default', addr: '0x7ffe0c' },
      { val: 8, state: 'default', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 4,
    description: '25 > 12 is TRUE. Swapping arr[0] and arr[1] -> Array: [12, 25, 48, 33, 8]',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '0', addr: '0x7ffd84' },
      { name: 'temp', type: 'int', val: '25', addr: '0x7ffd88' },
      { name: 'arr[i]', type: 'int', val: '12', addr: '0x7ffe00' },
    ],
    memory: [
      { val: 12, state: 'swapping', addr: '0x7ffe00' },
      { val: 25, state: 'swapping', addr: '0x7ffe04' },
      { val: 48, state: 'default', addr: '0x7ffe08' },
      { val: 33, state: 'default', addr: '0x7ffe0c' },
      { val: 8, state: 'default', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 3,
    description: 'Pass 1: Comparing arr[1] (25) and arr[2] (48). 25 < 48 is FALSE. No swap needed.',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '1', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '25', addr: '0x7ffe04' },
      { name: 'arr[i+1]', type: 'int', val: '48', addr: '0x7ffe08' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'comparing', addr: '0x7ffe04' },
      { val: 48, state: 'comparing', addr: '0x7ffe08' },
      { val: 33, state: 'default', addr: '0x7ffe0c' },
      { val: 8, state: 'default', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 1 }, { name: 'i+1', idx: 2 }],
  },
  {
    line: 3,
    description: 'Pass 1: Comparing arr[2] (48) and arr[3] (33)',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '2', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '48', addr: '0x7ffe08' },
      { name: 'arr[i+1]', type: 'int', val: '33', addr: '0x7ffe0c' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 48, state: 'comparing', addr: '0x7ffe08' },
      { val: 33, state: 'comparing', addr: '0x7ffe0c' },
      { val: 8, state: 'default', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 2 }, { name: 'i+1', idx: 3 }],
  },
  {
    line: 4,
    description: '48 > 33 is TRUE. Swapping arr[2] and arr[3] -> Array: [12, 25, 33, 48, 8]',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '2', addr: '0x7ffd84' },
      { name: 'temp', type: 'int', val: '48', addr: '0x7ffd88' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 33, state: 'swapping', addr: '0x7ffe08' },
      { val: 48, state: 'swapping', addr: '0x7ffe0c' },
      { val: 8, state: 'default', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 2 }, { name: 'i+1', idx: 3 }],
  },
  {
    line: 3,
    description: 'Pass 1: Comparing arr[3] (48) and arr[4] (8)',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '3', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '48', addr: '0x7ffe0c' },
      { name: 'arr[i+1]', type: 'int', val: '8', addr: '0x7ffe10' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 33, state: 'default', addr: '0x7ffe08' },
      { val: 48, state: 'comparing', addr: '0x7ffe0c' },
      { val: 8, state: 'comparing', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 3 }, { name: 'i+1', idx: 4 }],
  },
  {
    line: 4,
    description: '48 > 8 is TRUE. Swapping arr[3] and arr[4] -> Array: [12, 25, 33, 8, 48]. Pass 1 complete!',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '3', addr: '0x7ffd84' },
      { name: 'temp', type: 'int', val: '48', addr: '0x7ffd88' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 33, state: 'default', addr: '0x7ffe08' },
      { val: 8, state: 'swapping', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 3 }, { name: 'i+1', idx: 4 }],
  },
  {
    line: 3,
    description: 'Pass 2: Comparing arr[2] (33) and arr[3] (8)',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '2', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '33', addr: '0x7ffe08' },
      { name: 'arr[i+1]', type: 'int', val: '8', addr: '0x7ffe0c' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 33, state: 'comparing', addr: '0x7ffe08' },
      { val: 8, state: 'comparing', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 2 }, { name: 'i+1', idx: 3 }],
  },
  {
    line: 4,
    description: '33 > 8 is TRUE. Swapping arr[2] and arr[3] -> Array: [12, 25, 8, 33, 48]. Pass 2 complete!',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '2', addr: '0x7ffd84' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'default', addr: '0x7ffe04' },
      { val: 8, state: 'swapping', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 2 }, { name: 'i+1', idx: 3 }],
  },
  {
    line: 3,
    description: 'Pass 3: Comparing arr[1] (25) and arr[2] (8)',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '1', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '25', addr: '0x7ffe04' },
      { name: 'arr[i+1]', type: 'int', val: '8', addr: '0x7ffe08' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 25, state: 'comparing', addr: '0x7ffe04' },
      { val: 8, state: 'comparing', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 1 }, { name: 'i+1', idx: 2 }],
  },
  {
    line: 4,
    description: '25 > 8 is TRUE. Swapping arr[1] and arr[2] -> Array: [12, 8, 25, 33, 48]. Pass 3 complete!',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '1', addr: '0x7ffd84' },
    ],
    memory: [
      { val: 12, state: 'default', addr: '0x7ffe00' },
      { val: 8, state: 'swapping', addr: '0x7ffe04' },
      { val: 25, state: 'sorted', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 1 }, { name: 'i+1', idx: 2 }],
  },
  {
    line: 3,
    description: 'Pass 4: Comparing arr[0] (12) and arr[1] (8)',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '0', addr: '0x7ffd84' },
      { name: 'arr[i]', type: 'int', val: '12', addr: '0x7ffe00' },
      { name: 'arr[i+1]', type: 'int', val: '8', addr: '0x7ffe04' },
    ],
    memory: [
      { val: 12, state: 'comparing', addr: '0x7ffe00' },
      { val: 8, state: 'comparing', addr: '0x7ffe04' },
      { val: 25, state: 'sorted', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 4,
    description: '12 > 8 is TRUE. Swapping arr[0] and arr[1] -> Array: [8, 12, 25, 33, 48]',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'i', type: 'int', val: '0', addr: '0x7ffd84' },
    ],
    memory: [
      { val: 8, state: 'swapping', addr: '0x7ffe00' },
      { val: 12, state: 'swapping', addr: '0x7ffe04' },
      { val: 25, state: 'sorted', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'i', idx: 0 }, { name: 'i+1', idx: 1 }],
  },
  {
    line: 7,
    description: 'Bubble Sort execution complete! All RAM memory slots fully sorted: [8, 12, 25, 33, 48]',
    variables: [
      { name: 'n', type: 'int', val: '5', addr: '0x7ffd80' },
      { name: 'status', type: 'string', val: 'SORTED', addr: '0x7ffd84' },
    ],
    memory: [
      { val: 8, state: 'sorted', addr: '0x7ffe00' },
      { val: 12, state: 'sorted', addr: '0x7ffe04' },
      { val: 25, state: 'sorted', addr: '0x7ffe08' },
      { val: 33, state: 'sorted', addr: '0x7ffe0c' },
      { val: 48, state: 'sorted', addr: '0x7ffe10' },
    ],
    pointers: [{ name: 'done', idx: 4 }],
  },
];

const CODE_LINES = [
  { num: 1, text: 'void bubbleSort(int arr[], int n) {' },
  { num: 2, text: '    for (int i = 0; i < n - 1; i++) {' },
  { num: 3, text: '        if (arr[i] > arr[i + 1]) {' },
  { num: 4, text: '            std::swap(arr[i], arr[i + 1]);' },
  { num: 5, text: '        }' },
  { num: 6, text: '    }' },
  { num: 7, text: '}' },
];

export function IdeWorkbenchPreview() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const stepForward = useCallback(() => {
    setFrameIdx((prev) => (prev + 1) % IDE_FRAMES.length);
    setIsPlaying(false);
  }, []);

  const stepBackward = useCallback(() => {
    setFrameIdx((prev) => (prev > 0 ? prev - 1 : IDE_FRAMES.length - 1));
    setIsPlaying(false);
  }, []);

  const resetSimulation = useCallback(() => {
    setFrameIdx(0);
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'F8' || e.code === 'ArrowRight') {
        e.preventDefault();
        stepForward();
      } else if (e.code === 'F7' || e.code === 'ArrowLeft') {
        e.preventDefault();
        stepBackward();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        resetSimulation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, stepForward, stepBackward, resetSimulation]);

  // Automated timer stepping
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % IDE_FRAMES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentFrame = IDE_FRAMES[frameIdx];

  return (
    <div className="w-full ide-panel overflow-hidden shadow-2xl font-mono text-xs select-none">
      {/* IDE Top Window Bar */}
      <div className="ide-header px-4 py-2 flex items-center justify-between flex-wrap gap-2 text-[11px] text-[var(--text-secondary)]">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-[var(--text-primary)] font-bold flex items-center gap-1.5">
            <span className="text-[var(--syntax-keyword)] font-mono">[C++]</span> bubble_sort.cpp — Step {frameIdx + 1} of {IDE_FRAMES.length}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {isPlaying ? '● RUNNING' : '❚❚ PAUSED'}
          </span>
          <span className="text-[var(--text-muted)]">GCC 13.2 [-O0 -g]</span>
        </div>
      </div>

      {/* Main Split Workbench Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-color)] bg-[var(--bg-editor)]">
        {/* Left: Code Editor Panel */}
        <div className="lg:col-span-6 p-3 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)] text-[10px] text-[var(--text-muted)]">
            <span className="font-bold tracking-wider text-[var(--syntax-function)]">SOURCE EDITOR</span>
            <span>Line {currentFrame.line} : Col 9</span>
          </div>

          <div className="space-y-0.5 py-1">
            {CODE_LINES.map((line) => {
              const isActive = line.num === currentFrame.line;
              return (
                <div
                  key={line.num}
                  className={`flex items-center gap-3 px-2 py-1 rounded font-mono text-xs transition-colors duration-150 ${
                    isActive ? 'ide-active-line text-[var(--text-primary)] font-semibold' : 'text-[var(--text-secondary)] opacity-85'
                  }`}
                >
                  <span className="w-6 text-right text-[11px] text-[var(--text-muted)] select-none flex items-center justify-end gap-1">
                    {isActive ? <span className="text-[var(--syntax-keyword)] font-bold text-xs">▶</span> : null}
                    {line.num}
                  </span>
                  <span className="whitespace-pre font-mono">{line.text}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Variables Watch & RAM Inspector */}
        <div className="lg:col-span-6 p-3 space-y-4 bg-[var(--bg-panel)] flex flex-col justify-between">
          {/* Variables Watch Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-1 border-b border-[var(--border-color)] text-[10px] text-[var(--text-muted)]">
              <span className="font-bold tracking-wider text-[var(--syntax-number)]">VARIABLES WATCH WINDOW</span>
              <span>Scope: Local</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px] font-mono">
                <thead>
                  <tr className="text-[var(--text-muted)] text-[10px] border-b border-[var(--border-color)]">
                    <th className="pb-1 font-semibold">Name</th>
                    <th className="pb-1 font-semibold">Type</th>
                    <th className="pb-1 font-semibold">Value</th>
                    <th className="pb-1 font-semibold">RAM Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-primary)]">
                  {currentFrame.variables.map((v, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-panel-header)]">
                      <td className="py-1 text-[var(--syntax-function)] font-bold">{v.name}</td>
                      <td className="py-1 text-[var(--syntax-type)]">{v.type}</td>
                      <td className="py-1 text-[var(--syntax-number)] font-bold">{v.val}</td>
                      <td className="py-1 text-[var(--text-muted)] text-[10px]">{v.addr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Memory Visualizer Canvas */}
          <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
            <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
              <span className="font-bold tracking-wider text-[var(--syntax-keyword)]">RAM ARRAY MEMORY SLOTS</span>
              <span>Contiguous [5 × 4B]</span>
            </div>

            <div className="flex items-center justify-center gap-2 pt-2 pb-1">
              {currentFrame.memory.map((cell, idx) => {
                const pointer = currentFrame.pointers.find((p) => p.idx === idx);
                let stateClass = 'ram-cell';
                if (cell.state === 'comparing') stateClass = 'ram-cell-comparing';
                if (cell.state === 'swapping') stateClass = 'ram-cell-swapping';
                if (cell.state === 'sorted') stateClass = 'ram-cell-sorted';

                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1 max-w-[60px]">
                    <span className="h-4 text-[9px] font-bold text-[var(--primary-brand)]">
                      {pointer ? pointer.name : ''}
                    </span>

                    <div className={`w-full h-12 rounded-md border flex flex-col items-center justify-center font-bold text-sm ${stateClass}`}>
                      <span>{cell.val}</span>
                    </div>

                    <span className="text-[9px] text-[var(--text-muted)]">{cell.addr}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 1. Dedicated Debug Console Output Log Window */}
      <div className="bg-[var(--bg-editor)] px-4 py-2.5 border-t border-[var(--border-color)] space-y-1">
        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] font-mono">
          <span className="font-bold text-[var(--syntax-keyword)] uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            DEBUG CONSOLE OUTPUT
          </span>
          <span className="text-[9px] text-[var(--text-muted)]">stdout (100% Offline)</span>
        </div>
        <div className="p-2 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[11px] font-mono text-[var(--text-primary)] flex items-start gap-2">
          <span className="text-[var(--syntax-keyword)] font-bold font-mono text-[11px] select-none">&gt;</span>
          <p className="leading-snug break-words font-mono text-[11px]">{currentFrame.description}</p>
        </div>
      </div>

      {/* 2. Dedicated Debugger Playback Controls Toolbar */}
      <div className="ide-header px-4 py-2.5 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-[11px] text-[var(--text-secondary)] font-mono">
          <span className="font-bold text-[var(--text-primary)]">
            Step {frameIdx + 1} of {IDE_FRAMES.length}
          </span>
          <span className="text-[var(--text-muted)]">|</span>
          <span className="text-[var(--syntax-number)] font-mono">
            {Math.round(((frameIdx + 1) / IDE_FRAMES.length) * 100)}% Progress
          </span>
        </div>

        {/* Playback Control Cluster */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          <button
            onClick={resetSimulation}
            className="px-2.5 py-1.5 rounded bg-[var(--bg-panel)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-rose-400 font-bold text-[11px] transition-colors cursor-pointer"
            title="Reset Simulation [R]"
          >
            Reset (R)
          </button>

          <button
            onClick={stepBackward}
            className="px-3 py-1.5 rounded bg-[var(--bg-panel)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold text-[11px] transition-colors cursor-pointer"
            title="Step Back [F7 or ←]"
          >
            ← Step (F7)
          </button>

          <button
            onClick={togglePlay}
            className="px-4 py-1.5 rounded bg-[var(--primary-brand)] hover:opacity-90 text-white font-bold text-[11px] transition-opacity cursor-pointer shadow"
            title="Play / Pause [Space]"
          >
            {isPlaying ? 'Pause (Space)' : 'Play (Space)'}
          </button>

          <button
            onClick={stepForward}
            className="px-3 py-1.5 rounded bg-[var(--bg-panel)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold text-[11px] transition-colors cursor-pointer"
            title="Step Forward [F8 or →]"
          >
            Step (F8) →
          </button>
        </div>
      </div>
    </div>
  );
}
