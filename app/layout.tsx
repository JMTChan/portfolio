import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/context/ThemeProvider';
import { BASE_PATH, SITE_ORIGIN } from '@/lib/portfolio-data';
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

const title = 'Jasper Marc Chan — Wix Designer · Velo Developer · Full-Stack Web Developer';
const description =
  'Jasper Marc Chan — Wix Designer, Velo Developer, and AI-Assisted Full-Stack Web Developer based in Davao City, Philippines.';
const siteUrl = `${SITE_ORIGIN}${BASE_PATH}/`;
const previewImage = {
  url: `${siteUrl}og-image.png`,
  width: 1200,
  height: 630,
  alt: 'Jasper Marc Chan — Wix Designer, Velo Developer & Full-Stack Web Developer',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title,
  description,
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Jasper Marc Chan',
    title,
    description,
    images: [previewImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [previewImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme seeds the "business" palette for the static-export server pass;
    // themeScript switches it to a saved "dev" preference before the first paint,
    // which is why the hydration warning is suppressed on this element.
    <html
      lang="en"
      data-theme="business"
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
