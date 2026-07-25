'use client';

import React from 'react';
import { MemoryState } from '@/types/visualization';

interface MemoryVisualizerProps {
  memoryState: MemoryState;
}

export function MemoryVisualizer({ memoryState }: MemoryVisualizerProps) {
  const { variables = [], array = [], pointers = {} } = memoryState;

  return (
    <div className="p-3 space-y-4 bg-[var(--bg-panel)] h-full flex flex-col justify-between font-mono text-xs select-none">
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
              {variables.length > 0 ? (
                variables.map((v, idx) => (
                  <tr
                    key={idx}
                    className={`hover:bg-[var(--bg-panel-header)] ${
                      v.highlighted ? 'bg-[var(--breakpoint-bg)] font-bold' : ''
                    }`}
                  >
                    <td className="py-1 text-[var(--syntax-function)] font-bold">{v.name}</td>
                    <td className="py-1 text-[var(--syntax-type)]">{v.type || 'int'}</td>
                    <td className="py-1 text-[var(--syntax-number)] font-bold">{String(v.value)}</td>
                    <td className="py-1 text-[var(--text-muted)] text-[10px]">{v.address || '0x7ffd80'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-2 text-[var(--text-muted)] text-center text-[10px]">
                    No local variables in stack frame
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* RAM Array Memory Slots */}
      {array.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-[var(--border-color)]">
          <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span className="font-bold tracking-wider text-[var(--syntax-keyword)]">RAM ARRAY MEMORY SLOTS</span>
            <span>Contiguous [{array.length} × 4B]</span>
          </div>

          <div className="flex items-center justify-center gap-2 pt-2 pb-1 overflow-x-auto">
            {array.map((cell, idx) => {
              // Find matching pointer for this index
              const pointerEntry = Object.entries(pointers).find(([, ptrIdx]) => ptrIdx === cell.index);
              const pointerName = pointerEntry ? pointerEntry[0] : null;

              let stateClass = 'ram-cell';
              if (cell.state === 'comparing') stateClass = 'ram-cell-comparing';
              if (cell.state === 'swapping') stateClass = 'ram-cell-swapping';
              if (cell.state === 'sorted') stateClass = 'ram-cell-sorted';
              if (cell.state === 'active') stateClass = 'ram-cell-active';

              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 min-w-[48px] max-w-[60px]">
                  <span className="h-4 text-[9px] font-bold text-[var(--primary-brand)]">
                    {pointerName || ''}
                  </span>

                  <div className={`w-full h-12 rounded-md border flex flex-col items-center justify-center font-bold text-sm ${stateClass}`}>
                    <span>{cell.value}</span>
                  </div>

                  <span className="text-[9px] text-[var(--text-muted)]">{cell.address || `0x7ffe0${idx * 4}`}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
