import type {ThemeId, ThemeMeta, ThemeRegistryEntry} from './types';

// ---------------------------------------------------------------------------
// Panduan menambah tema ke-3+:
// 1. Tambah ID baru pada `ThemeId` dan (jika perlu) nama ikon pada
//    `ThemeIconName` di `src/lib/themes/types.ts`.
// 2. Tambah entry baru pada `THEME_ENTRIES` di file ini (urutan entry
//    menentukan urutan tampil di ThemeSwitcher).
// 3. Buat stylesheet `src/styles/themes/<nama>.css` dengan selector
//    `html[data-theme="<nama>"]`, lalu import di `src/app/globals.css`.
// 4. Tidak ada perubahan lain yang diperlukan: ThemeSwitcher membaca registry
//    ini secara dinamis.
// ---------------------------------------------------------------------------

export const DEFAULT_THEME: ThemeId = 'classic';

export const THEME_ENTRIES: readonly ThemeRegistryEntry[] = [
  {
    meta: {
      id: 'classic',
      label: 'Classic',
      // description: 'Dark glassmorphism dengan aksen neon lembut.',
      icon: 'sparkles',
      accent: '#8b7fff',
    },
  },
  {
    meta: {
      id: 'neumorphism',
      label: 'Neumorphism',
      // description: 'Soft UI terang dengan permukaan emboss dan aksen coral.',
      icon: 'soft',
      accent: '#d9534f',
    },
  },
];

export const THEMES: readonly ThemeMeta[] = THEME_ENTRIES.map((entry) => entry.meta);

const themeIds = new Set<string>(THEMES.map((theme) => theme.id));

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && themeIds.has(value);
}

export function resolveTheme(value: unknown): ThemeId {
  return isThemeId(value) ? value : DEFAULT_THEME;
}

export function getThemeMeta(id: ThemeId): ThemeMeta {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}
