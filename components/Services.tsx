'use client';

import { portfolio } from '@/lib/portfolio-data';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-wrap scroll-mt-24 px-6 py-12 sm:px-8 sm:py-16">
      <Reveal>
        <SectionHead id="services" title="Services" sub="How I can help" />
      </Reveal>

      <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
        {portfolio.services.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.08}>
            <div className="h-full bg-background p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-foreground">{service.title}</h3>
              <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-muted">
                {service.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-5 font-mono text-xs leading-relaxed text-subtle">
        Tools I use: {portfolio.serviceTools.join(' · ')}
      </p>
    </section>
  );
}
