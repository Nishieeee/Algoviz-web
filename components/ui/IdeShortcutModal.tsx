'use client';

import React from 'react';

interface IdeShortcutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IdeShortcutModal({ isOpen, onClose }: IdeShortcutModalProps) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Space', action: 'Play / Pause Simulation', desc: 'Toggle auto-stepping playback' },
    { key: 'F8 or →', action: 'Step Forward', desc: 'Execute next C++ code line' },
    { key: 'F7 or ←', action: 'Step Backward', desc: 'Rewind execution to previous step' },
    { key: 'R', action: 'Reset Execution', desc: 'Reset debugger back to Frame 1' },
    { key: '?', action: 'Toggle Shortcuts Help', desc: 'Open / close this cheat sheet overlay' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 select-none font-mono text-xs">
      <div className="w-full max-w-md ide-panel p-5 rounded-lg border border-[var(--border-color)] space-y-4 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <span className="font-bold text-sm text-[var(--text-primary)] font-sans flex items-center gap-2">
            <span>⌨ IDE Keyboard Shortcuts</span>
          </span>
          <button
            onClick={onClose}
            className="text-[var(--text-muted)] hover:text-white text-base font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="space-y-2">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <span className="font-bold text-[var(--syntax-keyword)] text-xs font-sans block">{s.action}</span>
                <span className="text-[10px] text-[var(--text-muted)]">{s.desc}</span>
              </div>
              <kbd className="px-2 py-1 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] font-mono text-[11px] font-bold">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[var(--border-color)] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-[var(--primary-brand)] text-white font-bold text-xs cursor-pointer hover:opacity-90 transition-opacity"
          >
            Close (Esc)
          </button>
        </div>
      </div>
    </div>
  );
}
