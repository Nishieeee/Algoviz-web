'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';
import { ThemeVariant } from '@/types/settings';

const THEME_OPTIONS: {
  id: ThemeVariant;
  name: string;
  description: string;
  colors: { bg: string; surface: string; primary: string; accent: string };
}[] = [
  {
    id: 'wmsu',
    name: 'WMSU College (Forest Green + Gray)',
    description: 'Official college theme featuring Forest Green and Cool Slate Gray.',
    colors: { bg: '#111827', surface: '#1f2937', primary: '#059669', accent: '#10b981' },
  },
  {
    id: 'default',
    name: 'Slate Modern',
    description: 'Balanced dark slate theme optimized for code readability.',
    colors: { bg: '#0f172a', surface: '#1e293b', primary: '#3b82f6', accent: '#06b6d4' },
  },
  {
    id: 'dark',
    name: 'Midnight Dark',
    description: 'High contrast dark palette with indigo accents.',
    colors: { bg: '#09090b', surface: '#18181b', primary: '#6366f1', accent: '#8b5cf6' },
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon',
    description: 'Vibrant neon cyan & magenta for dynamic focus.',
    colors: { bg: '#0d0221', surface: '#190938', primary: '#ff007f', accent: '#00f0ff' },
  },
  {
    id: 'dracula',
    name: 'Dracula Theme',
    description: 'Classic dark palette with soft pastel highlights.',
    colors: { bg: '#282a36', surface: '#343746', primary: '#ff79c6', accent: '#bd93f9' },
  },
];

const SPEED_OPTIONS = [0.5, 1.0, 1.5, 2.0];

export default function SettingsPage() {
  const { settings, setTheme, setSpeed, resetSettings, isLoaded } = useSettings();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--text-main)]">
          Application Settings
        </h1>
        <p className="text-sm text-[var(--text-muted)] mt-1">
          Customize your visualizer theme and default playback speed. Preferences are saved automatically to offline storage.
        </p>
      </div>

      {/* Theme Variants Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
            <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 73v4a2 2 0 002 2h4a2 2 0 002-2V7a2 2 0 00-2-2h-4a2 2 0 00-2 2v4a2 2 0 002 2h4" />
            </svg>
            UI Design Theme Variants
          </h2>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--surface-hover)] text-[var(--text-muted)] border border-[var(--border)] font-mono">
            Active: {settings.activeVariant}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {THEME_OPTIONS.map((theme) => {
            const isSelected = settings.activeVariant === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 solid-panel flex flex-col justify-between gap-4 cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'border-[var(--primary)] ring-2 ring-[var(--primary)] ring-offset-2 ring-offset-[var(--background)] glow-primary'
                    : 'border-[var(--border)] hover:border-[var(--surface-hover)] hover:scale-[1.02]'
                }`}
              >
                {/* Header & Swatch */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[var(--text-main)]">{theme.name}</span>
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] shadow-sm" />
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{theme.description}</p>
                </div>

                {/* Swatches preview */}
                <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/40 border border-white/5">
                  <div className="w-6 h-6 rounded-md shadow-inner" style={{ backgroundColor: theme.colors.bg }} />
                  <div className="w-6 h-6 rounded-md shadow-inner" style={{ backgroundColor: theme.colors.surface }} />
                  <div className="w-6 h-6 rounded-md shadow-inner" style={{ backgroundColor: theme.colors.primary }} />
                  <div className="w-6 h-6 rounded-md shadow-inner" style={{ backgroundColor: theme.colors.accent }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Playback Speed Section */}
      <section className="p-6 rounded-2xl solid-panel border border-[var(--border)] space-y-4">
        <h2 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
          <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Default Playback Speed
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Adjust the step animation interval speed when visualizing algorithm execution.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {SPEED_OPTIONS.map((speed) => {
            const isSelected = settings.playbackSpeed === speed;
            return (
              <button
                key={speed}
                onClick={() => setSpeed(speed)}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--primary)] text-white shadow-lg glow-primary scale-105'
                    : 'bg-[var(--surface-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)] border border-[var(--border)]'
                }`}
              >
                {speed}x
              </button>
            );
          })}
        </div>
      </section>

      {/* Reset & Persistence Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <span>Preferences stored locally (`localStorage`)</span>
        </div>

        <button
          onClick={resetSettings}
          className="text-xs font-semibold text-rose-400 hover:text-rose-300 underline cursor-pointer transition-colors"
        >
          Reset to default settings
        </button>
      </div>
    </div>
  );
}
