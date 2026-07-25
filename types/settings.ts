export type ThemeVariant = 'default' | 'dark' | 'cyberpunk' | 'dracula' | 'emerald';

export interface UserSettings {
  id: string;
  activeVariant: ThemeVariant;
  playbackSpeed: number; // e.g., 0.5, 1.0, 1.5, 2.0
}

export const DEFAULT_SETTINGS: UserSettings = {
  id: 'user_default',
  activeVariant: 'default',
  playbackSpeed: 1.0,
};
