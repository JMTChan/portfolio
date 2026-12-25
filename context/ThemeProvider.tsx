'use client';

import {
  Fragment,
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { DEFAULT_MODE, MODE_STORAGE_KEY } from '@/lib/theme-script';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';

export type Mode = 'business' | 'dev';

interface ThemeContextValue {
  /** true when the "dev" track is active */
  isDevMode: boolean;
  /** convenience string: "dev" | "business" */
  mode: Mode;
  /** flip between the two tracks */
  toggleMode: () => void;
  /** set a specific track */
  setMode: (mode: Mode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // The static HTML is always rendered in DEFAULT_MODE. If the visitor saved the
  // other mode, the script in app/layout.tsx has already applied its palette and
  // hidden the page content; the effect below swaps the content before paint.
  const [mode, setModeState] = useState<Mode>(DEFAULT_MODE);
  const [restored, setRestored] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    // Read storage rather than data-theme: if hydration fails, React re-renders
    // <html> and resets the attribute to DEFAULT_MODE.
    try {
      const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
      if ((saved === 'business' || saved === 'dev') && saved !== DEFAULT_MODE) {
        root.setAttribute('data-theme', saved);
        setModeState(saved);
        setRestored(true);
      }
    } catch {
      /* ignore unavailable storage */
    }
    root.removeAttribute('data-restoring');
  }, []);

  const setMode = useCallback((next: Mode) => {
    setModeState(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, next);
    } catch {
      /* ignore unavailable storage */
    }
  }, []);

  const toggleMode = useCallback(
    () => setMode(mode === 'dev' ? 'business' : 'dev'),
    [mode, setMode],
  );

  return (
    <ThemeContext.Provider
      value={{ isDevMode: mode === 'dev', mode, toggleMode, setMode }}
    >
      {/* Remount on restore so the default content doesn't play its exit animation. */}
      <Fragment key={restored ? 'restored' : 'initial'}>{children}</Fragment>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return ctx;
}
