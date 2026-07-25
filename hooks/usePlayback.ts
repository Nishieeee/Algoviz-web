'use client';

import { useState, useEffect, useCallback } from 'react';
import { VisualFrame } from '@/types/visualization';
import { useSettings } from '@/context/SettingsContext';

export interface UsePlaybackOptions {
  frames: VisualFrame[];
  initialSpeed?: number;
}

export function usePlayback({ frames }: UsePlaybackOptions) {
  const { settings } = useSettings();
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalFrames = frames.length;
  const currentFrame = frames[currentFrameIndex] || frames[0];

  const stepForward = useCallback(() => {
    setCurrentFrameIndex((prev) => (prev + 1) % totalFrames);
  }, [totalFrames]);

  const stepBackward = useCallback(() => {
    setCurrentFrameIndex((prev) => (prev > 0 ? prev - 1 : totalFrames - 1));
  }, [totalFrames]);

  const jumpToFrame = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalFrames) {
        setCurrentFrameIndex(index);
        setIsPlaying(false);
      }
    },
    [totalFrames]
  );

  const reset = useCallback(() => {
    setCurrentFrameIndex(0);
    setIsPlaying(false);
  }, []);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);
  const togglePlay = useCallback(() => setIsPlaying((prev) => !prev), []);

  // Keyboard Shortcuts Listener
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
        setIsPlaying(false);
        stepForward();
      } else if (e.code === 'F7' || e.code === 'ArrowLeft') {
        e.preventDefault();
        setIsPlaying(false);
        stepBackward();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        reset();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, stepForward, stepBackward, reset]);

  // Automated Frame Stepping Timer
  useEffect(() => {
    if (!isPlaying) return;

    // Base interval is 2000ms divided by playbackSpeed (e.g. 1.0x = 2000ms, 2.0x = 1000ms)
    const intervalMs = Math.max(400, 2000 / (settings.playbackSpeed || 1.0));

    const timer = setInterval(() => {
      setCurrentFrameIndex((prev) => {
        if (prev + 1 >= totalFrames) {
          setIsPlaying(false); // Stop at end of execution
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, totalFrames, settings.playbackSpeed]);

  return {
    currentFrameIndex,
    currentFrame,
    totalFrames,
    isPlaying,
    speed: settings.playbackSpeed,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBackward,
    jumpToFrame,
    reset,
  };
}
