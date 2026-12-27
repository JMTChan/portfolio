import type { Metadata } from 'next';
import type { Mode } from '@/context/ThemeProvider';
import { BASE_PATH, SITE_ORIGIN } from './portfolio-data';
import { MODE_PATHS } from './theme-script';

const PAGES: Record<Mode, { title: string; description: string; image: string; alt: string }> = {
  dev: {
    title: 'Jasper Marc Chan — Full-Stack Web Developer · Next.js · Wix',
    description:
      'AI-assisted full-stack web developer in Davao City, Philippines. I build custom web apps that businesses run on with Next.js and TypeScript, plus professional Wix websites.',
    image: 'og-image.png',
    alt: 'Jasper Marc Chan — Full-Stack Web Developer. Custom web apps that businesses run on.',
  },
  business: {
    title: 'Jasper Marc Chan — Wix Website Designer & Developer',
    description:
      'Wix website designer and developer in Davao City, Philippines. New Wix websites, redesigns, custom Velo features, and ongoing maintenance for businesses.',
    image: 'og-wix.png',
    alt: 'Jasper Marc Chan — Wix Website Designer & Developer. I design and build Wix websites for businesses.',
  },
};

export function pageMetadata(mode: Mode): Metadata {
  const { title, description, image, alt } = PAGES[mode];
  const root = `${SITE_ORIGIN}${BASE_PATH}`;
  const url = `${root}${MODE_PATHS[mode]}`;
  const images = [{ url: `${root}/${image}`, width: 1200, height: 630, alt }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: 'Jasper Marc Chan', title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
