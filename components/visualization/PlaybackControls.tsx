'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, StepForward, StepBack } from 'lucide-react';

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
          <Badge variant="keyword">{speed}x Speed</Badge>
        </div>

        {/* Control Buttons Cluster */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          <Button
            variant="destructive"
            size="sm"
            onClick={onReset}
            title="Reset Simulation [R]"
            className="gap-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset (R)</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onStepBackward}
            title="Step Back [F7 or ←]"
            className="gap-1"
          >
            <StepBack className="w-3.5 h-3.5" />
            <span>Step (F7)</span>
          </Button>

          <Button
            variant="default"
            size="sm"
            onClick={onTogglePlay}
            title="Play / Pause [Space]"
            className="gap-1 min-w-[110px]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause (Space)</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play (Space)</span>
              </>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onStepForward}
            title="Step Forward [F8 or →]"
            className="gap-1"
          >
            <span>Step (F8)</span>
            <StepForward className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
