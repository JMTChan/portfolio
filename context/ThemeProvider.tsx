'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { modeFromPath } from '@/lib/theme-script';
import { useIsomorphicLayoutEffect } from '@/lib/use-isomorphic-layout-effect';

export type Mode = 'business' | 'dev';

interface ThemeContextValue {
  /** true when the "dev" track is active */
  isDevMode: boolean;
  /** convenience string: "dev" | "business" */
  mode: Mode;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** The address decides the mode, so a shared link always opens on the right work. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const mode = modeFromPath(usePathname() ?? '/');

  useIsomorphicLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ isDevMode: mode === 'dev', mode }}>
      {children}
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
