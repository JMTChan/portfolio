import type { Mode } from '@/context/ThemeProvider';

/** Each mode has its own address: "/" is dev, "/wix/" is business. */
export const MODE_PATHS: Record<Mode, string> = { dev: '/', business: '/wix/' };

/** `pathname` excludes the base path, as returned by usePathname(). */
export const modeFromPath = (pathname: string): Mode =>
  /^\/wix\/?$/.test(pathname) ? 'business' : 'dev';

/**
 * Runs inline in <head>, before the first paint. Both pages share one root
 * layout, whose HTML always carries the dev palette, so this applies the
 * business palette when the page is opened at /wix/.
 */
export const themeScript = `if(/\\/wix\\/?$/.test(location.pathname))document.documentElement.setAttribute('data-theme','business')`;
