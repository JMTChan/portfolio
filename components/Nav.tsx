'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeProvider';
import { portfolio, getContent } from '@/lib/portfolio-data';
import { NAV_LABELS, SECTIONS } from '@/lib/sections';
import RealityToggle from './RealityToggle';

export default function Nav() {
  const { mode } = useTheme();
  const content = getContent(mode);
  const links = SECTIONS[mode].flatMap((id) => {
    const label = NAV_LABELS[id];
    return label ? [[label, `#${id}`]] : [];
  });
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Holds the target section while the mobile menu plays its exit animation.
  const pendingHref = useRef<string | null>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (open) {
      setHidden(false);
      return;
    }
    setHidden(y > prev && y > 200);
  });

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Keep the bar visible for the duration of the scroll so the transform
    // animation can't fight the scroll.
    setHidden(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    // Keep the URL hash in sync without letting the browser jump.
    window.history.replaceState(null, '', href);
  };

  // Desktop: nothing is animating, so scroll immediately.
  const handleDesktopClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    scrollToSection(href);
  };

  // Mobile: close first, scroll once the panel has finished collapsing.
  const handleMobileClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    pendingHref.current = href;
    setOpen(false);
  };

  const handleExitComplete = () => {
    const href = pendingHref.current;
    pendingHref.current = null;
    if (href) scrollToSection(href);
  };

  return (
    <motion.nav
      animate={{ y: hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md backdrop-saturate-150"
    >
      <div className="mx-auto flex max-w-wrap items-center justify-between px-6 py-3.5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleDesktopClick(e, '#top')}
          className="flex items-baseline gap-3"
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
            {portfolio.identity.name}
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-[0.04em] text-subtle lg:inline">
            {content.tagline}
          </span>
        </a>

        <div className="hidden items-center gap-4 md:flex lg:gap-7">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleDesktopClick(e, href)}
              className="group relative text-sm text-muted transition-colors hover:text-foreground"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 ease-editorial group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <RealityToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="text-foreground md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={handleExitComplete}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="mx-auto flex max-w-wrap flex-col gap-1 px-6 py-3">
              {links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => handleMobileClick(e, href)}
                  className="py-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
