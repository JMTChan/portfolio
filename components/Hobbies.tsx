'use client';

import { portfolio } from '@/lib/portfolio-data';
import SectionHead from './SectionHead';
import WorkGrid from './WorkGrid';

export default function Hobbies() {
  return (
    <section id="hobbies" className="mx-auto w-full max-w-wrap scroll-mt-24 px-6 py-12 sm:px-8 sm:py-16">
      <SectionHead title="Hobbies" sub="Things I build for fun" />

      <WorkGrid items={portfolio.hobbies} kind="hobby" />
    </section>
  );
}
