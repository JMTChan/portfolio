'use client';

import {
  Fragment,
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { MODE_STORAGE_KEY } from '@/lib/theme-script';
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
  // The static HTML is always rendered in "business" mode. If the visitor saved
  // "dev", the script in app/layout.tsx has already applied the dev palette and
  // hidden the page content; the effect below swaps the content before paint.
  const [mode, setModeState] = useState<Mode>('business');
  const [restored, setRestored] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    // Read storage rather than data-theme: if hydration fails, React re-renders
    // <html> and resets the attribute to "business".
    try {
      if (window.localStorage.getItem(MODE_STORAGE_KEY) === 'dev') {
        root.setAttribute('data-theme', 'dev');
        setModeState('dev');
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
      {/* Remount on restore so the business content doesn't play its exit animation. */}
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
