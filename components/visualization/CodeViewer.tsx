'use client';

import React from 'react';

interface CodeViewerProps {
  codeSnippet: string;
  activeLine: number;
}

export function CodeViewer({ codeSnippet, activeLine }: CodeViewerProps) {
  const lines = codeSnippet.split('\n');

  return (
    <div className="bg-[var(--bg-editor)] p-3 space-y-2 font-mono text-xs overflow-x-auto h-full flex flex-col justify-between">
      <div className="flex items-center justify-between pb-2 border-b border-[var(--border-color)] text-[10px] text-[var(--text-muted)]">
        <span className="font-bold tracking-wider text-[var(--syntax-function)]">SOURCE EDITOR</span>
        <span>Active Line: {activeLine}</span>
      </div>

      <div className="space-y-0.5 py-1 flex-1">
        {lines.map((lineText, idx) => {
          const lineNum = idx + 1;
          const isActive = lineNum === activeLine;

          return (
            <div
              key={lineNum}
              className={`flex items-center gap-3 px-2 py-1 rounded font-mono text-xs transition-colors duration-150 ${
                isActive ? 'ide-active-line text-[var(--text-primary)] font-semibold' : 'text-[var(--text-secondary)] opacity-85'
              }`}
            >
              <span className="w-6 text-right text-[11px] text-[var(--text-muted)] select-none flex items-center justify-end gap-1">
                {isActive ? <span className="text-[var(--syntax-keyword)] font-bold text-xs">▶</span> : null}
                {lineNum}
              </span>
              <span className="whitespace-pre font-mono">{lineText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
