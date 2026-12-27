import type { Mode } from '@/context/ThemeProvider';

export type SectionId =
  | 'projects' | 'services' | 'about' | 'experience' | 'skills' | 'hobbies' | 'contact';

/** Page order for each mode. Section numbers and the menu follow it. */
export const SECTIONS: Record<Mode, SectionId[]> = {
  dev: ['projects', 'about', 'experience', 'skills', 'hobbies', 'contact'],
  business: ['projects', 'services', 'about', 'experience', 'contact'],
};

/** Menu labels; sections without one are left out of the menu. */
export const NAV_LABELS: Partial<Record<SectionId, string>> = {
  projects: 'Work',
  services: 'Services',
  about: 'About',
  experience: 'Experience',
  skills: 'Skills',
  contact: 'Contact',
};

/** "01", "02"… */
export const sectionNumber = (mode: Mode, id: SectionId): string =>
  String(SECTIONS[mode].indexOf(id) + 1).padStart(2, '0');
