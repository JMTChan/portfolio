'use client';

import { useTheme } from '@/context/ThemeProvider';
import { getContent, portfolio } from '@/lib/portfolio-data';
import SectionHead from './SectionHead';

export default function Skills() {
  const { mode } = useTheme();
  const c = getContent(mode);

  return (
    <section id="skills" className="mx-auto w-full max-w-wrap scroll-mt-24 px-6 py-12 sm:px-8 sm:py-16">
      <SectionHead
        title="Skills & Stack"
        sub="Platforms and tools I work with"
      />

      <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {portfolio.skillGroups.map((group) => (
          <div key={group.label}>
            <h3
              className={`mb-4 text-base font-semibold ${
                group.label === c.emphasisGroup ? 'text-accent' : 'text-foreground'
              }`}
            >
              {group.label}
            </h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
