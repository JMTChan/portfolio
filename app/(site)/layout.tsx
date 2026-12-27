import type { ReactNode } from 'react';
import Site from '@/components/Site';

/**
 * Both addresses show the same site in a different mode. Rendering it here, not
 * in the pages, keeps it mounted when the toggle moves between them, so the
 * switch still animates. The pages only supply their own metadata.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Site />
      {children}
    </>
  );
}
