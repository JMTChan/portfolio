'use client';

import { portfolio } from '@/lib/portfolio-data';
import SectionHead from './SectionHead';

export default function Services() {
  return (
    <section id="services" className="mx-auto w-full max-w-wrap scroll-mt-24 px-6 py-12 sm:px-8 sm:py-16">
      <SectionHead title="Services" sub="How I can help" />

      <div className="grid gap-x-16 gap-y-9 sm:grid-cols-2">
        {portfolio.services.map((service) => (
          <div key={service.title}>
            <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
            <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-muted">{service.text}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-base text-subtle">
        Tools I use: {portfolio.serviceTools.join(', ')}
      </p>
    </section>
  );
}
