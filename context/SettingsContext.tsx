'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SETTINGS, ThemeVariant, UserSettings } from '@/types/settings';

interface SettingsContextType {
  settings: UserSettings;
  setTheme: (variant: ThemeVariant) => void;
  setSpeed: (speed: number) => void;
  resetSettings: () => void;
  isLoaded: boolean;
}

const STORAGE_KEY = 'wmsu_algoviz_settings';

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hydrate settings on client load
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.error('Failed to load settings from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Apply data-theme attribute whenever activeVariant changes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', settings.activeVariant);
    }
  }, [settings.activeVariant]);

  const saveSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  };

  const setTheme = (variant: ThemeVariant) => {
    saveSettings({ ...settings, activeVariant: variant });
  };

  const setSpeed = (speed: number) => {
    saveSettings({ ...settings, playbackSpeed: speed });
  };

  const resetSettings = () => {
    saveSettings(DEFAULT_SETTINGS);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        setTheme,
        setSpeed,
        resetSettings,
        isLoaded,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
