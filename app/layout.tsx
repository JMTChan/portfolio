import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/context/ThemeProvider';
import { SITE_ORIGIN } from '@/lib/portfolio-data';
import { themeScript } from '@/lib/theme-script';
import './globals.css';

// Bundled so builds never depend on Google Fonts being reachable.
// One variable font (latin subset) covers the whole weight range below.
const schibsted = localFont({
  src: './fonts/schibsted-grotesk-latin.woff2',
  weight: '400 900',
  variable: '--font-schibsted',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: 'Jasper Marc Chan',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme seeds the dev palette; themeScript switches it for /wix/ before
    // the first paint, which is why the hydration warning is suppressed here.
    <html
      lang="en"
      data-theme="dev"
      suppressHydrationWarning
      className={schibsted.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
