'use client';

import React from 'react';

interface PlaybackControlsProps {
  currentFrameIndex: number;
  totalFrames: number;
  isPlaying: boolean;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onJumpToFrame: (index: number) => void;
}

export function PlaybackControls({
  currentFrameIndex,
  totalFrames,
  isPlaying,
  speed,
  onTogglePlay,
  onStepForward,
  onStepBackward,
  onReset,
  onJumpToFrame,
}: PlaybackControlsProps) {
  const progressPercent = Math.round(((currentFrameIndex + 1) / totalFrames) * 100);

  return (
    <div className="ide-header px-4 py-3 border-t border-[var(--border-color)] space-y-3 font-mono text-xs select-none">
      {/* Frame Progress Slider Bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
          <span>FRAME PROGRESS SLIDER</span>
          <span>{progressPercent}% Completed</span>
        </div>

        <input
          type="range"
          min={0}
          max={totalFrames - 1}
          value={currentFrameIndex}
          onChange={(e) => onJumpToFrame(Number(e.target.value))}
          className="w-full accent-[var(--primary-brand)] h-1.5 bg-[var(--bg-main)] rounded cursor-pointer"
        />
      </div>

      {/* Control Buttons & Progress Counter Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-[11px] text-[var(--text-secondary)] font-mono">
          <span className="font-bold text-[var(--text-primary)]">
            Step {currentFrameIndex + 1} of {totalFrames}
          </span>
          <span className="text-[var(--text-muted)]">|</span>
          <span className="text-[var(--syntax-number)] font-mono">{speed}x Speed</span>
        </div>

        {/* Control Buttons Cluster */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          <button
            onClick={onReset}
            className="px-2.5 py-1.5 rounded bg-[var(--bg-panel)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-rose-400 font-bold text-[11px] transition-colors cursor-pointer"
            title="Reset Simulation [R]"
          >
            Reset (R)
          </button>

          <button
            onClick={onStepBackward}
            className="px-3 py-1.5 rounded bg-[var(--bg-panel)] hover:bg-[var(--border-color)] border border-[var(--border-color)] text-[var(--text-primary)] font-bold text-[11px] transition-colors cursor-pointer"
            title="Step Back [F7 or ←]"
          >
            ← Step (F7)
          </button>

          <button
            onClick={onTogglePlay}
            className="px-4 py-1.5 rounded bg-[var(--primary-brand)] hover:opacity-90 text-white font-bold text-[11px] transition-opacity cursor-pointer shadow"
            title="Play / Pause [Space]"
          >
            {isPlaying ? 'Pause (Space)' : 'Play (Space)'}
          </button>

          <button
            onClick={onStepForward}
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
