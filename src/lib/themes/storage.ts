import {DEFAULT_THEME, resolveTheme} from './registry';
import type {ThemeId} from './types';

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const THEME_CHANGE_EVENT = 'portfolio-theme-change';

export function applyTheme(theme: ThemeId): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
}

export function readStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  try {
    return resolveTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

export function storeTheme(theme: ThemeId): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // localStorage bisa tidak tersedia (mode privat); tema tetap diterapkan di DOM.
  }
}

export function setTheme(theme: ThemeId): void {
  const resolved = resolveTheme(theme);
  applyTheme(resolved);
  storeTheme(resolved);

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<ThemeId>(THEME_CHANGE_EVENT, {detail: resolved}));
  }
}
