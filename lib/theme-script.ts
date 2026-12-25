import type { Mode } from '@/context/ThemeProvider';

/** The mode baked into the static HTML, shown to anyone without a saved choice. */
export const DEFAULT_MODE: Mode = 'dev';

/**
 * Where a visitor's choice is saved. The original 'portfolio-mode' key was
 * written on every visit, even when nobody touched the toggle, so it is ignored.
 */
export const MODE_STORAGE_KEY = 'portfolio-mode-choice';

/**
 * Runs inline in <head>, before the first paint. For visitors who saved the
 * non-default mode it applies that palette and hides the content (see
 * `data-restoring` in globals.css) until ThemeProvider swaps in the right text.
 * The timeout reveals the page anyway if the app's JavaScript fails to load.
 */
export const themeScript = `try{var m=localStorage.getItem('${MODE_STORAGE_KEY}');if((m==='business'||m==='dev')&&m!=='${DEFAULT_MODE}'){var r=document.documentElement;r.setAttribute('data-theme',m);r.setAttribute('data-restoring','');setTimeout(function(){r.removeAttribute('data-restoring')},3000)}}catch(e){}`;
