'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AlgorithmTopic } from '@/types/visualization';
import { usePlayback } from '@/hooks/usePlayback';
import { CodeViewer } from './CodeViewer';
import { MemoryVisualizer } from './MemoryVisualizer';
import { DebugConsoleLog } from './DebugConsoleLog';
import { PlaybackControls } from './PlaybackControls';
import { IdeShortcutModal } from '@/components/ui/IdeShortcutModal';

interface VisualizationWorkbenchProps {
  topic: AlgorithmTopic;
}

export function VisualizationWorkbench({ topic }: VisualizationWorkbenchProps) {
  const playback = usePlayback({ frames: topic.frames });
  const [mobileTab, setMobileTab] = useState<'code' | 'memory'>('code');
  const [isShortcutModalOpen, setIsShortcutModalOpen] = useState(false);

  // Global '?' key listener for help modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === '?') {
        e.preventDefault();
        setIsShortcutModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="space-y-4 max-w-6xl mx-auto font-mono text-xs">
      {/* Top Header Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-panel)] p-3 rounded border border-[var(--border-color)]">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/"
            className="px-2.5 py-1 rounded bg-[var(--bg-main)] hover:bg-[var(--bg-panel-header)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-[11px]"
          >
            ← Workspace Explorer
          </Link>
          <span className="text-[var(--text-muted)]">/</span>
          <span className="text-[var(--syntax-keyword)] font-bold">{topic.filename}</span>
        </div>

        <div className="flex items-center gap-2 text-[11px] flex-wrap">
          <button
            onClick={() => setIsShortcutModalOpen(true)}
            className="px-2.5 py-1 rounded bg-[var(--bg-main)] hover:bg-[var(--bg-panel-header)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold transition-colors cursor-pointer"
            title="Press '?' for keyboard shortcuts"
          >
            ⌨ Shortcuts (?)
          </button>
          <span className="px-2 py-0.5 rounded bg-[var(--bg-main)] text-[var(--syntax-type)] border border-[var(--border-color)] capitalize">
            {topic.difficulty}
          </span>
          <span className="px-2 py-0.5 rounded bg-[var(--bg-main)] text-[var(--syntax-number)] border border-[var(--border-color)] uppercase">
            {topic.category.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Main IDE Debugger Window */}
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
              <span className="text-[var(--syntax-keyword)] font-mono">[C++]</span> {topic.title}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              {playback.isPlaying ? '● RUNNING' : '❚❚ PAUSED'}
            </span>
            <span className="text-[var(--text-muted)]">GCC 13.2 [-O0 -g]</span>
          </div>
        </div>

        {/* Mobile Tab Switcher (< 768px) */}
        <div className="lg:hidden flex border-b border-[var(--border-color)] bg-[var(--bg-panel-header)]">
          <button
            onClick={() => setMobileTab('code')}
            className={`flex-1 py-2 font-bold text-xs font-sans transition-colors cursor-pointer border-b-2 ${
              mobileTab === 'code'
                ? 'border-[var(--primary-brand)] text-[var(--text-primary)] bg-[var(--bg-panel)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            Source Code Editor
          </button>
          <button
            onClick={() => setMobileTab('memory')}
            className={`flex-1 py-2 font-bold text-xs font-sans transition-colors cursor-pointer border-b-2 ${
              mobileTab === 'memory'
                ? 'border-[var(--primary-brand)] text-[var(--text-primary)] bg-[var(--bg-panel)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            RAM Memory Inspector
          </button>
        </div>

        {/* Split Grid: Code + Memory (Desktop side-by-side, Mobile tabbed) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-color)] bg-[var(--bg-editor)] min-h-[320px]">
          <div className={`lg:col-span-6 ${mobileTab === 'code' ? 'block' : 'hidden lg:block'}`}>
            <CodeViewer codeSnippet={topic.codeSnippet} activeLine={playback.currentFrame.activeLine} />
          </div>

          <div className={`lg:col-span-6 ${mobileTab === 'memory' ? 'block' : 'hidden lg:block'}`}>
            <MemoryVisualizer memoryState={playback.currentFrame.memoryState} />
          </div>
        </div>

        {/* Console Log Output */}
        <DebugConsoleLog description={playback.currentFrame.description} />

        {/* Playback Controls Toolbar */}
        <PlaybackControls
          currentFrameIndex={playback.currentFrameIndex}
          totalFrames={playback.totalFrames}
          isPlaying={playback.isPlaying}
          speed={playback.speed}
          onPlay={playback.play}
          onPause={playback.pause}
          onTogglePlay={playback.togglePlay}
          onStepForward={playback.stepForward}
          onStepBackward={playback.stepBackward}
          onReset={playback.reset}
          onJumpToFrame={playback.jumpToFrame}
        />
      </div>

      {/* Shortcuts Cheat Sheet Modal */}
      <IdeShortcutModal isOpen={isShortcutModalOpen} onClose={() => setIsShortcutModalOpen(false)} />
    </div>
  );
}
