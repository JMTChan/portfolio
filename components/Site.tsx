'use client';

import type { ComponentType } from 'react';
import { useTheme } from '@/context/ThemeProvider';
import { SECTIONS, type SectionId } from '@/lib/sections';
import Nav from './Nav';
import Hero from './Hero';
import Projects from './Projects';
import Services from './Services';
import About from './About';
import Experience from './Experience';
import Skills from './Skills';
import Hobbies from './Hobbies';
import Contact from './Contact';
import Footer from './Footer';

const COMPONENTS: Record<SectionId, ComponentType> = {
  projects: Projects,
  services: Services,
  about: About,
  experience: Experience,
  skills: Skills,
  hobbies: Hobbies,
  contact: Contact,
};

export default function Site() {
  const { mode } = useTheme();

  return (
    <>
      <Nav />
      <main>
        <Hero />
        {SECTIONS[mode].map((id) => {
          const Section = COMPONENTS[id];
          return <Section key={id} />;
        })}
      </main>
      <Footer />
    </>
  );
}
