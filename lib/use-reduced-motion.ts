import { useState } from 'react';
import { useIsomorphicLayoutEffect } from './use-isomorphic-layout-effect';

/**
 * Hydration-safe replacement for framer-motion's useReducedMotion. That one
 * returns the visitor's setting on the very first render, which doesn't match
 * the static HTML and makes React throw the page away and redraw it. This one
 * starts as `false`, like the static HTML, then updates before the next paint.
 */
export function useReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduce;
}
