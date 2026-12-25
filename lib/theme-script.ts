export const MODE_STORAGE_KEY = 'portfolio-mode';

/**
 * Runs inline in <head>, before the first paint. For visitors who saved "dev"
 * it applies the dev palette and hides the content (see `data-restoring` in
 * globals.css) until ThemeProvider swaps in the dev text. The timeout reveals
 * the page anyway if the app's JavaScript fails to load.
 */
export const themeScript = `try{if(localStorage.getItem('${MODE_STORAGE_KEY}')==='dev'){var r=document.documentElement;r.setAttribute('data-theme','dev');r.setAttribute('data-restoring','');setTimeout(function(){r.removeAttribute('data-restoring')},3000)}}catch(e){}`;
