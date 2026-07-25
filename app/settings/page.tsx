'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';
import { ThemeVariant } from '@/types/settings';

const IDE_THEMES: {
  id: ThemeVariant;
  name: string;
  badge: string;
  description: string;
  colors: { bg: string; surface: string; primary: string; accent: string };
}[] = [
  {
    id: 'wmsu',
    name: 'WMSU CS Studio',
    badge: 'Official IDE',
    description: 'Dark slate IDE theme with emerald execution highlights designed for WMSU CS.',
    colors: { bg: '#0B1120', surface: '#1E293B', primary: '#059669', accent: '#10B981' },
  },
  {
    id: 'default',
    name: 'JetBrains Darcula',
    badge: 'CLion Style',
    description: 'Classic JetBrains IDE color scheme with warm syntax and blue highlights.',
    colors: { bg: '#1E1F22', surface: '#2B2D30', primary: '#3574F0', accent: '#56A8F5' },
  },
  {
    id: 'dark',
    name: 'Neovim TokyoNight',
    badge: 'Vim Studio',
    description: 'High contrast TokyoNight palette optimized for terminal editor setups.',
    colors: { bg: '#1A1B26', surface: '#24283B', primary: '#7AA2F7', accent: '#BB9AF7' },
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Synth',
    badge: 'Neon Terminal',
    description: 'Vibrant neon pink & electric cyan syntax highlighting for dynamic focus.',
    colors: { bg: '#0D051B', surface: '#1F0D3D', primary: '#FF007F', accent: '#00F0FF' },
  },
  {
    id: 'dracula',
    name: 'Dracula Suite',
    badge: 'Pastel IDE',
    description: 'Classic Dracula vampire purple with pastel green and cyan tokens.',
    colors: { bg: '#1E1F29', surface: '#282A36', primary: '#FF79C6', accent: '#BD93F9' },
  },
  {
    id: 'emerald',
    name: 'Solarized Cyber',
    badge: 'Teal Slate',
    description: 'Eco-teal and lime syntax theme for high legibility in low light.',
    colors: { bg: '#041E26', surface: '#0A2D37', primary: '#2DD4BF', accent: '#84CC16' },
  },
];

const SPEED_OPTIONS = [0.5, 1.0, 1.5, 2.0];

export default function SettingsPage() {
  const { settings, setTheme, setSpeed, resetSettings, isLoaded } = useSettings();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-6 h-6 border-2 border-[var(--primary-brand)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-mono text-xs">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight font-sans">
          IDE Preferences & Environment
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Configure visualizer editor themes, step animation intervals, and offline storage settings.
        </p>
      </div>

      {/* Theme Selector */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[var(--text-primary)] font-sans flex items-center gap-2">
            <span>Editor Color Schemes</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-panel-header)] border border-[var(--border-color)] text-[var(--syntax-keyword)] capitalize">
              Active: {settings.activeVariant}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {IDE_THEMES.map((theme) => {
            const isSelected = settings.activeVariant === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`p-3.5 rounded ide-panel border text-left transition-all cursor-pointer space-y-3 ${
                  isSelected
                    ? 'border-[var(--primary-brand)] ring-1 ring-[var(--primary-brand)] bg-[var(--bg-panel-header)]'
                    : 'border-[var(--border-color)] hover:border-[var(--text-muted)]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-[var(--text-primary)] font-sans">{theme.name}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-muted)]">
                    {theme.badge}
                  </span>
                </div>

                <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed font-sans">{theme.description}</p>

                {/* Swatch Preview Row */}
                <div className="p-2 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.colors.bg }} />
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.colors.surface }} />
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.colors.primary }} />
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.colors.accent }} />
                  </div>
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white"
                    style={{ backgroundColor: theme.colors.primary }}
                  >
                    SELECT
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Playback Speed */}
      <section className="p-4 rounded ide-panel border border-[var(--border-color)] space-y-3">
        <h2 className="text-sm font-bold text-[var(--text-primary)] font-sans">
          Debugger Stepping Speed Multiplier
        </h2>
        <p className="text-[11px] text-[var(--text-secondary)] font-sans">
          Adjust step execution interval when running automated playback.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {SPEED_OPTIONS.map((speed) => {
            const isSelected = settings.playbackSpeed === speed;
            return (
              <button
                key={speed}
                onClick={() => setSpeed(speed)}
                className={`px-4 py-2 rounded font-bold text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--primary-brand)] text-white'
                    : 'bg-[var(--bg-main)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-color)]'
                }`}
              >
                {speed}x {speed === 0.5 ? '(Slow)' : speed === 1.0 ? '(Normal)' : speed === 2.0 ? '(Turbo)' : ''}
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer Reset */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)] text-[11px]">
        <span className="text-[var(--text-muted)]">Preferences synced to client `localStorage`</span>
        <button
          onClick={resetSettings}
          className="text-rose-400 hover:text-rose-300 font-bold underline cursor-pointer"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
