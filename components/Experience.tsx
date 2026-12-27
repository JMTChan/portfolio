'use client';

import { useTheme } from '@/context/ThemeProvider';
import { portfolio } from '@/lib/portfolio-data';
import SectionHead from './SectionHead';

export default function Experience() {
  const { mode } = useTheme();

  return (
    <section id="experience" className="mx-auto w-full max-w-wrap scroll-mt-24 px-6 py-12 sm:px-8 sm:py-16">
      <SectionHead title="Experience" sub="Where the work has been" />

      <div className="-mt-10">
        {portfolio.experience.map((job) => (
          <article key={job.company} className="grid gap-4 border-b border-border py-8 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{job.company}</h3>
              <div className="mt-1 space-y-0.5">
                {job.periods.map((p) => (
                  <p key={p} className="text-sm text-subtle">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-base font-medium text-accent">{job.role}</p>
              <ul className="space-y-2.5">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
