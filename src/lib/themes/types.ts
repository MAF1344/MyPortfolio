export type ThemeId = 'classic' | 'neumorphism';

export type ThemeIconName = 'sparkles' | 'soft';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  description?: string;
  icon: ThemeIconName;
  accent: string;
}

export interface ThemeRegistryEntry {
  meta: ThemeMeta;
}
