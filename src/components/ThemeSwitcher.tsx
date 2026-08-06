'use client';

import {useCallback, useEffect, useId, useRef, useState} from 'react';
import {DEFAULT_THEME, THEMES, getThemeMeta, resolveTheme} from '@/lib/themes/registry';
import {THEME_CHANGE_EVENT, THEME_STORAGE_KEY, applyTheme, readStoredTheme, setTheme} from '@/lib/themes/storage';
import type {ThemeIconName, ThemeId} from '@/lib/themes/types';

interface ThemeSwitcherProps {
  className?: string;
}

function ThemeIcon({name, className}: {name: ThemeIconName; className?: string}) {
  if (name === 'soft') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <rect x="9" y="9" width="6" height="6" rx="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
    </svg>
  );
}

export default function ThemeSwitcher({className}: ThemeSwitcherProps) {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME);
  const [open, setOpen] = useState(false);

  const menuId = useId();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const stored = readStoredTheme();
    applyTheme(stored);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi tema tersimpan setelah mount (localStorage hanya ada di browser)
    setThemeState(stored);

    const sync = (next: ThemeId) => {
      applyTheme(next);
      setThemeState(next);
    };

    const handleThemeChange = (event: Event) => {
      sync(resolveTheme((event as CustomEvent<unknown>).detail));
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        sync(resolveTheme(event.newValue));
      }
    };

    window.addEventListener(THEME_CHANGE_EVENT, handleThemeChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, handleThemeChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const selectedIndex = Math.max(
      0,
      THEMES.findIndex((item) => item.id === theme),
    );
    optionRefs.current[selectedIndex]?.focus();

    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, theme]);

  const selectTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    setTheme(next);
  }, []);

  const current = getThemeMeta(theme);

  const closeAndFocusTrigger = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const focusOption = (index: number) => {
    const count = THEMES.length;
    const next = ((index % count) + count) % count;
    optionRefs.current[next]?.focus();
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    const currentIndex = optionRefs.current.findIndex((node) => node === document.activeElement);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusOption(currentIndex + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusOption(currentIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusOption(0);
        break;
      case 'End':
        event.preventDefault();
        focusOption(THEMES.length - 1);
        break;
      case 'Tab':
        setOpen(false);
        break;
    }
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={dropdownRef} className={`relative min-w-0 shrink ${className ?? ''}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Tema tampilan: ${current.label}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className="theme-switcher-trigger flex h-8 min-w-0 max-w-full shrink items-center gap-1.5 rounded-full px-2.5">
        <span className="shrink-0" style={{color: current.accent}}>
          <ThemeIcon name={current.icon} className="h-4 w-4 shrink-0" />
        </span>
        <span className="min-w-0 max-w-[4.5rem] truncate font-body text-xs font-medium leading-none sm:max-w-none">{current.label}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 7.5l5 5 5-5" />
        </svg>
      </button>

      <ul
        id={menuId}
        role="listbox"
        aria-label="Pilih tema tampilan"
        aria-hidden={!open}
        data-open={open ? 'true' : 'false'}
        onKeyDown={handleMenuKeyDown}
        className="theme-switcher-menu absolute top-full right-0 z-[70] mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl p-1.5">
        {THEMES.map((item, index) => {
          const isActive = item.id === theme;
          return (
            <li key={item.id} role="none">
              <button
                ref={(node) => {
                  optionRefs.current[index] = node;
                }}
                type="button"
                role="option"
                aria-selected={isActive}
                tabIndex={-1}
                onClick={() => {
                  selectTheme(item.id);
                  closeAndFocusTrigger();
                }}
                className={`theme-switcher-option flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left ${
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}>
                <span className="mt-0.5 shrink-0" style={{color: item.accent}}>
                  <ThemeIcon name={item.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-body text-sm font-medium break-words">{item.label}</span>
                  {item.description && <span className="mt-0.5 block font-body text-xs text-ink-muted break-words">{item.description}</span>}
                </span>
                {isActive && (
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
