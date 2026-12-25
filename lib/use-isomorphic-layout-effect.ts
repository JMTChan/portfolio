import { useEffect, useLayoutEffect } from 'react';

/** useLayoutEffect warns during the static-export server pass, so fall back there. */
export const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;
