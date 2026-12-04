import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'finpulse-color-scheme';
type StoredScheme = 'light' | 'dark' | null;
export type ResolvedTheme = 'light' | 'dark';

function getSystemScheme(): ResolvedTheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function readStoredScheme(): StoredScheme {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function applySchemeToDocument(stored: StoredScheme, system: ResolvedTheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = stored ?? 'light dark';
  }
  const resolved = stored ?? system;
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

export function useTheme() {
  const [storedScheme, setStoredScheme] = useState<StoredScheme>(readStoredScheme);
  const [systemScheme, setSystemScheme] = useState<ResolvedTheme>(getSystemScheme);

  const resolvedTheme: ResolvedTheme = storedScheme ?? systemScheme;

  useEffect(() => {
    applySchemeToDocument(storedScheme, systemScheme);
  }, [storedScheme, systemScheme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handleMediaChange);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next =
        event.newValue === 'light' || event.newValue === 'dark'
          ? event.newValue
          : null;
      setStoredScheme(next);
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentlyRendered = storedScheme ?? currentSystem;
    const target: ResolvedTheme = currentlyRendered === 'dark' ? 'light' : 'dark';

    if (target === currentSystem) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      setStoredScheme(null);
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors
      }
      setStoredScheme(target);
    }
  }, [storedScheme]);

  return {
    theme: resolvedTheme,
    isOverride: storedScheme !== null,
    toggleTheme,
  };
}
