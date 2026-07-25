'use client';

import React from 'react';
import { useSettings } from '@/context/SettingsContext';
import { ThemeVariant } from '@/types/settings';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Palette, Zap, RotateCcw, Check } from 'lucide-react';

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
        <h1 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] tracking-tight font-sans flex items-center gap-2">
          <Palette className="w-6 h-6 text-[var(--primary-brand)]" />
          <span>IDE Preferences & Environment</span>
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
            <Badge variant="keyword" className="capitalize">
              Active: {settings.activeVariant}
            </Badge>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {IDE_THEMES.map((theme) => {
            const isSelected = settings.activeVariant === theme.id;
            return (
              <Card
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`cursor-pointer transition-all ${
                  isSelected ? 'border-[var(--primary-brand)] ring-1 ring-[var(--primary-brand)] bg-[var(--bg-panel-header)]' : 'hover:border-[var(--text-muted)]'
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{theme.name}</CardTitle>
                    <Badge variant="outline">{theme.badge}</Badge>
                  </div>
                  <CardDescription>{theme.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="p-2 rounded bg-[var(--bg-editor)] border border-[var(--border-color)] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded shadow-inner" style={{ backgroundColor: theme.colors.bg }} />
                      <div className="w-4 h-4 rounded shadow-inner" style={{ backgroundColor: theme.colors.surface }} />
                      <div className="w-4 h-4 rounded shadow-inner" style={{ backgroundColor: theme.colors.primary }} />
                      <div className="w-4 h-4 rounded shadow-inner" style={{ backgroundColor: theme.colors.accent }} />
                    </div>

                    <Button
                      variant={isSelected ? 'default' : 'secondary'}
                      size="sm"
                      className="h-6 px-2 text-[10px] gap-1"
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      <span>{isSelected ? 'ACTIVE' : 'SELECT'}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Playback Speed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[var(--primary-brand)]" />
            <span>Debugger Stepping Speed Multiplier</span>
          </CardTitle>
          <CardDescription>
            Adjust step execution interval when running automated playback.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap items-center gap-2">
            {SPEED_OPTIONS.map((speed) => {
              const isSelected = settings.playbackSpeed === speed;
              return (
                <Button
                  key={speed}
                  variant={isSelected ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSpeed(speed)}
                >
                  {speed}x {speed === 0.5 ? '(Slow)' : speed === 1.0 ? '(Normal)' : speed === 2.0 ? '(Turbo)' : ''}
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Footer Reset */}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)] text-[11px]">
        <span className="text-[var(--text-muted)]">Preferences synced to client `localStorage`</span>
        <Button
          variant="destructive"
          size="sm"
          onClick={resetSettings}
          className="gap-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </Button>
      </div>
    </div>
  );
}
