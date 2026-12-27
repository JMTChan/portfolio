import type { Config } from 'tailwindcss';

/**
 * Theme colors are NOT hardcoded here. Each token resolves to a CSS variable
 * (defined in app/globals.css) that is swapped by the `data-theme` attribute
 * on <html>. The `<alpha-value>` placeholder lets Tailwind opacity modifiers
 * (e.g. `bg-surface/70`, `text-accent/40`) keep working.
 *
 * Components therefore use clean native-style utilities — `bg-background`,
 * `text-foreground`, `border-border`, `text-accent` — and the actual color is
 * decided entirely by the active theme.
 */
const themeColor = (cssVar: string) => `rgb(var(${cssVar}) / <alpha-value>)`;

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './context/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: themeColor('--color-bg'),
        surface: themeColor('--color-surface'),
        'surface-2': themeColor('--color-surface-2'),
        foreground: themeColor('--color-fg'),
        muted: themeColor('--color-fg-muted'),
        subtle: themeColor('--color-fg-subtle'),
        border: themeColor('--color-border'),
        'border-strong': themeColor('--color-border-strong'),
        accent: themeColor('--color-accent'),
        'accent-strong': themeColor('--color-accent-strong'),
        'on-accent': themeColor('--color-on-accent'),
      },
      fontFamily: {
        // Wired up via next/font in app/layout.tsx
        sans: ['var(--font-schibsted)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        wrap: '1240px',
      },
      borderRadius: {
        // Barely rounded
        DEFAULT: '4px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      letterSpacing: {
        tightest: '-0.025em',
      },
    },
  },
  plugins: [],
};

export default config;
