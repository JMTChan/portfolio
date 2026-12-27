import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/context/ThemeProvider';
import { SITE_ORIGIN } from '@/lib/portfolio-data';
import { themeScript } from '@/lib/theme-script';
import './globals.css';

// Fonts are bundled so builds never depend on Google Fonts being reachable.
// Each file is a variable font (latin subset) covering the weight range below.
const fraunces = localFont({
  src: './fonts/fraunces-latin.woff2',
  weight: '400 700',
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const outfit = localFont({
  src: './fonts/outfit-latin.woff2',
  weight: '300 600',
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrains = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 500',
  variable: '--font-mono',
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
      className={`${fraunces.variable} ${outfit.variable} ${jetbrains.variable}`}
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
