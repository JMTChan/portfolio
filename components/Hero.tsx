'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { useTheme } from '@/context/ThemeProvider';
import { BASE_PATH, getContent, getProjects, portfolio } from '@/lib/portfolio-data';
import WordReveal from './WordReveal';

const swap = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export default function Hero() {
  const { mode, isDevMode } = useTheme();
  const c = getContent(mode);
  const main = getProjects(mode).featured[0];

  return (
    <header id="top" className="mx-auto w-full max-w-wrap px-6 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        {/* LEFT — swaps wholesale on toggle */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div key={mode} {...swap}>
              {/* headline — words rise in on load */}
              <h1
                className={
                  isDevMode
                    ? 'max-w-[18ch] text-4xl font-semibold leading-[1.05] tracking-tightest text-foreground sm:text-5xl lg:text-6xl'
                    : 'max-w-[15ch] text-5xl font-semibold leading-[0.98] tracking-tightest text-foreground sm:text-6xl'
                }
              >
                <WordReveal text={c.headline} />
              </h1>

              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">{c.lede}</p>

              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-subtle">
                {c.role} in Davao City, PH. {c.availability}.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded bg-accent px-5 py-3 text-sm font-medium text-on-accent transition-colors duration-300 ease-editorial hover:bg-accent-strong"
                >
                  View work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded border border-border-strong px-5 py-3 text-sm font-medium text-foreground transition-colors duration-300 ease-editorial hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
                <a
                  href={portfolio.identity.resumeUrl[mode]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted transition-colors duration-300 ease-editorial hover:text-accent"
                >
                  <FileText className="h-4 w-4" />
                  View resume
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — the lead project for this mode */}
        <AnimatePresence mode="wait">
          <motion.div key={mode} {...swap}>
            <a
              href={main.url ?? '#projects'}
              target={main.url ? '_blank' : undefined}
              rel={main.url ? 'noopener noreferrer' : undefined}
              className="group block overflow-hidden rounded border border-border-strong bg-surface transition-colors duration-300 ease-editorial hover:border-accent"
            >
              <img
                src={`${BASE_PATH}${main.heroImage ?? main.image}`}
                alt={`${main.title} homepage`}
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <span className="flex items-center justify-between gap-4 border-t border-border px-4 py-3">
                <span className="text-base font-semibold text-foreground">{main.title}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent">
                  Visit site
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
    </header>
  );
}
