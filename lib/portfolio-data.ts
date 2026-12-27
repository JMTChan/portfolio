import type { Mode } from '@/context/ThemeProvider';

/** Prefix for files in /public when the site is served under a basePath. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Where the site is hosted; social previews need absolute URLs. Update for a custom domain. */
export const SITE_ORIGIN = 'https://jmtchan.github.io';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface ModeContent {
  role: string;
  headline: string;
  /** short punchy phrase that types out under the headline */
  heroType: string;
  tagline: string;
  kicker: string;
  lede: string;
  skills: string[];
  about: string[];
  emphasisGroup: string;
  projectsTitle: string;
  projectsSub: string;
  contactHeadline: string;
  contactLede: string;
}

export interface Project {
  slug: string;
  title: string;
  year: number;
  track: Mode;
  /** false moves the project down to the "Other projects" group */
  featured: boolean;
  category: string;
  blurb: string;
  tags: string[];
  url: string | null;
  /** shown in place of the link when `url` is null */
  linkNote?: string;
  image: string | null;
}

export interface ExperienceItem {
  company: string;
  role: string;
  periods: string[];
  bullets: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Identity {
  name: string;
  shortName: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  /** one resume per mode: light for business, dark for dev */
  resumeUrl: Record<Mode, string>;
}

export interface PortfolioData {
  identity: Identity;
  content: Record<Mode, ModeContent>;
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  projects: Project[];
  /** dev-side personal/hobby builds — separate from client/professional work */
  hobbies: Project[];
  marquee: string[];
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

export const portfolio: PortfolioData = {
  identity: {
    name: 'Jasper Marc Chan',
    shortName: 'JMC',
    location: 'Davao City, Philippines',
    email: 'jaspermarc911@yahoo.com',
    phone: '+63 977 218 7379',
    githubUrl: 'https://github.com/JMTChan',
    linkedinUrl: 'https://linkedin.com/in/jaspermarc-chan/',
    resumeUrl: {
      business:
        'https://drive.google.com/file/d/1M4QUYRWO5amJUTc5LEf0APvB629kZ2zI/view?usp=sharing',
      dev: 'https://drive.google.com/file/d/1kVVAOnqyyUaCoxlcQGlmwOH85cuNN17v/view?usp=sharing',
    },
  },

  content: {
    business: {
      role: 'Wix Website Designer & Developer',
      headline: 'Websites that quietly do their job well.',
      heroType: 'Designed end to end.',
      tagline: 'Wix Classic · Client work',
      kicker: 'Available for new projects',
      lede: 'I design and develop custom Wix websites for businesses, legal practices, and political campaigns, responsive, CMS-driven, and built to convert.',
      skills: ['Wix Classic', 'Wix Studio', 'Velo', 'CMS Collections', 'Jotform Automation', 'SEO Optimization'],
      about: [
        'I build the kind of websites that quietly do their job well, fast, responsive, and built with intention rather than decoration.',
        'Over 5 years of client work, I have designed and developed custom sites mainly on Wix Classic, with Wix Studio and Velo when a project calls for them, from business and CMS-driven platforms to legal practice sites and political campaign pages.',
        'Most of my work comes from returning clients, which I take as the best signal I am doing something right.',
      ],
      emphasisGroup: 'Wix Ecosystem',
      projectsTitle: 'Selected Work',
      projectsSub: 'Client builds on Wix Classic & Wix Studio',
      contactHeadline: 'Have a project in mind?',
      contactLede:
        'Whether you need a Wix site built from scratch, a redesign, or custom functionality added, I would love to hear about it.',
    },
    dev: {
      role: 'AI-Assisted Full-Stack Engineer',
      headline: 'I build custom web apps that businesses run on.',
      heroType: 'Shipped end to end.',
      tagline: 'Next.js · TypeScript · Full-stack',
      kicker: 'Open to contract & full-time roles',
      lede: 'Marketplaces, online stores, directories, and whatever your business needs next. I design, build, and launch them with Next.js, TypeScript, and an AI-assisted workflow.',
      skills: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'Neon Postgres', 'Stripe Connect', 'Cloudflare R2'],
      about: [
        'I build full-stack web applications with an AI-assisted workflow, typed end to end, deployed to the edge, and shipped fast without cutting corners on craft.',
        'My current focus is Next.js and TypeScript on the frontend, Prisma and Neon Postgres for data, Stripe Connect for payments, and Cloudflare R2 for storage. I lean on tools like Claude Code to move quickly through complex features.',
        'The foundation is 5 years of client work, most of it on Wix Classic. That product instinct, shipping for real users and returning clients, carries directly into the systems I build now.',
      ],
      emphasisGroup: 'Modern Web',
      projectsTitle: 'Shipped Systems',
      projectsSub: 'Full-stack apps & engineering work',
      contactHeadline: 'Got something to build?',
      contactLede:
        'Whether it is a Next.js app, a payments integration, or a system that needs to scale, let us talk through it.',
    },
  },

  skillGroups: [
    {
      label: 'Wix Ecosystem',
      items: ['Wix Classic', 'Wix Studio', 'Velo by Wix', 'Dynamic Pages', 'CMS Collections', 'Custom Functionality'],
    },
    {
      label: 'Modern Web',
      items: ['Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Prisma ORM', 'PostgreSQL', 'Neon'],
    },
    {
      label: 'Integrations',
      items: ['Stripe Connect', 'Cloudflare R2', 'Vercel', 'Jotform', 'REST APIs'],
    },
    {
      label: 'Design & Workflow',
      items: ['AI-Assisted Dev', 'UI / UX Design', 'Responsive Design', 'SEO Optimization', 'Performance'],
    },
  ],

  experience: [
    {
      company: 'Simply Fast Websites',
      role: 'Wix Website Designer & Full-Stack Web Developer',
      periods: ['Apr 2023 – Nov 2023', 'May 2025 – Present'],
      bullets: [
        'Designed and developed custom Wix Classic websites, including zellner.realestate with a Velo property search, phpc.biz, and urbanfuelco.com.',
        'Built ilovefdl.com, a multi-vendor marketplace, community newspaper, and business directory for Fond du Lac, Wisconsin, as an AI-assisted Next.js app using Claude Code, TypeScript, Tailwind, Prisma, Neon Postgres, Stripe Connect, Cloudflare R2, and Vercel.',
        'Built loveyoulocal.com, a coffee store with subscriptions and an affiliate program, and buylocalwisconsin.com, a statewide multi-vendor marketplace, with Next.js, TypeScript, Prisma, and Stripe.',
        'Maintained and updated existing client websites for performance, responsiveness, and scalability.',
      ],
    },
    {
      company: 'Attorney Sholdon Daniels, PLLC',
      role: 'Wix Website Designer & Wix Studio Developer',
      periods: ['Jan 2024 – Dec 2024', 'Jun 2025 – May 2026'],
      bullets: [
        'Designed and developed custom Wix and Wix Studio sites for legal and political campaign projects.',
        'Built and maintained DanielsForUS.com and the original sholdondaniels.com using Wix Studio with responsive layouts and modern UI/UX.',
        'Implemented custom functionality and optimized performance for client engagement and accessibility.',
        'Provided maintenance, updates, and technical support.',
      ],
    },
    {
      company: 'Achieve Greatness, LLC',
      role: 'Wix Website Designer & Velo Developer',
      periods: ['Jul 2021 – Mar 2023'],
      bullets: [
        'Designed and developed responsive business websites on Wix Classic, including achievegreatness.co, with Velo for custom features.',
        'Created custom layouts, CMS-driven pages, and interactive features tailored to client requirements.',
        'Maintained and optimized websites for performance, security, and UX.',
        'Collaborated directly with clients to deliver scalable, visually engaging web solutions.',
      ],
    },
  ],

  projects: [
    {
      slug: 'i-love-fdl',
      title: 'I Love FDL',
      year: 2026,
      track: 'dev',
      featured: true,
      category: 'Full-stack · Marketplace & newspaper · 2026',
      blurb:
        'A multi-vendor marketplace, community newspaper, and business directory for Fond du Lac, Wisconsin. Built as an AI-assisted Next.js application with Stripe Connect, Cloudflare R2, and Neon Postgres.',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe Connect', 'Tailwind'],
      url: 'https://ilovefdl.com',
      image: '/assets/ilovefdl.webp',
    },
    {
      slug: 'the-sauna-mill',
      title: 'The Sauna Mill',
      year: 2026,
      track: 'dev',
      featured: true,
      category: 'Full-stack · Directory & marketplace · 2026',
      blurb:
        'A nationwide platform for finding a sauna to visit, rent, stay at, buy, or have custom built. Features location-based search, an interactive map, guides, and self-serve listings for owners and businesses.',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'MapLibre'],
      url: 'https://thesaunamill.com',
      image: '/assets/thesaunamill.webp',
    },
    {
      slug: 'love-you-local',
      title: 'Love You Local',
      year: 2026,
      track: 'dev',
      featured: true,
      category: 'Full-stack · E-commerce · 2026',
      blurb:
        'A coffee store and community brand supporting local businesses and American jobs. Includes Stripe checkout, Coffee Club subscriptions, customer accounts, and an affiliate program.',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'Tailwind'],
      url: 'https://loveyoulocal.com',
      image: '/assets/loveyoulocal.webp',
    },
    {
      slug: 'shop-wisconsin',
      title: 'Shop Wisconsin',
      year: 2026,
      track: 'dev',
      featured: true,
      category: 'Full-stack · Multi-vendor marketplace · 2026',
      blurb:
        'A statewide marketplace for Wisconsin-based product businesses. Shoppers can browse by category, region, or map, and choose shipping or in-store pickup, with vendor payments through Stripe Connect.',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe Connect', 'MapLibre'],
      url: 'https://buylocalwisconsin.com',
      image: '/assets/buylocalwisconsin.webp',
    },
    {
      slug: 'zellner-real-estate',
      title: 'Zellner Real Estate',
      year: 2026,
      track: 'business',
      featured: true,
      category: 'Wix Classic · Real estate · 2026',
      blurb:
        'Website for a full-service brokerage in Fond du Lac, Wisconsin, with agent profiles, service pages, and a Velo-powered property search using local MLS listings.',
      tags: ['Wix Classic', 'Velo', 'MLS Search'],
      url: 'https://www.zellner.realestate/',
      image: '/assets/zellner.webp',
    },
    {
      slug: 'premier-home-property-concierge',
      title: 'Premier Home & Property Concierge',
      year: 2026,
      track: 'business',
      featured: true,
      category: 'Wix Classic · Property services · 2026',
      blurb:
        'Website for a property management and home concierge company in Idaho, with dedicated pages for each service and every city it covers.',
      tags: ['Wix Classic', 'Responsive', 'SEO'],
      url: 'https://www.phpc.biz/',
      image: '/assets/premierconcierge.webp',
    },
    {
      slug: 'urban-fuel',
      title: 'Urban Fuel & Co',
      year: 2025,
      track: 'business',
      featured: true,
      category: 'Wix Classic · Coffee shop · 2025',
      blurb:
        'Website for a coffee shop in Fond du Lac, Wisconsin, with an online menu, private venue details, and quick ways to call and reserve a table.',
      tags: ['Wix Classic', 'Responsive', 'UI/UX'],
      url: 'https://www.urbanfuelco.com/',
      image: '/assets/urbanfuel.webp',
    },
    {
      slug: 'daniels-for-us',
      title: 'Daniels For US',
      year: 2024,
      track: 'business',
      featured: false,
      category: 'Wix Studio · Political · 2024',
      blurb:
        'Political campaign website for Attorney Sholdon Daniels, built on Wix Studio with responsive layouts, modern UI/UX, and custom functionality for engagement and accessibility.',
      tags: ['Wix Studio', 'Velo', 'Responsive', 'UI/UX'],
      url: 'https://danielsforus.com',
      image: '/assets/danielsforus.webp',
    },
    {
      slug: 'sholdon-daniels-pllc',
      title: 'Sholdon Daniels, PLLC',
      year: 2024,
      track: 'business',
      featured: false,
      category: 'Wix Studio · Legal · 2024',
      blurb:
        'Professional legal practice website with modern UI/UX, responsive design, and a clear client-facing communication structure. Built and maintained on Wix Studio.',
      tags: ['Wix Studio', 'Velo', 'SEO', 'UI/UX'],
      url: null,
      linkNote: 'Site has since been redesigned',
      image: '/assets/sholdondaniels.webp',
    },
    {
      slug: 'humanitas-staffing',
      title: 'Humanitas Staffing',
      year: 2025,
      track: 'business',
      featured: true,
      category: 'Wix Classic · Jotform · 2025',
      blurb:
        'Replaced PDF-based application workflows with a custom Jotform solution integrated into a Wix Classic website — streamlining the application process and improving accessibility.',
      tags: ['Wix Classic', 'Jotform', 'Automation'],
      url: 'https://humanitasholdings.com',
      image: '/assets/humanitasholding.webp',
    },
    {
      slug: 'ancilla-corporation',
      title: 'Ancilla Corporation',
      year: 2025,
      track: 'business',
      featured: false,
      category: 'Wix Studio · Business · 2025',
      blurb:
        'Responsive business website built on Wix Studio with modern layouts, responsive sections, and an SEO-focused structure.',
      tags: ['Wix Studio', 'Responsive', 'SEO'],
      url: null,
      linkNote: 'Site has since been redesigned',
      image: '/assets/ancillaco.webp',
    },
    {
      slug: 'achieve-greatness',
      title: 'Achieve Greatness',
      year: 2021,
      track: 'business',
      featured: true,
      category: 'Wix Classic · Business · 2021',
      blurb:
        'Responsive business website built on Wix Classic with Velo — custom layouts, CMS-driven pages, and interactive features tailored to client requirements.',
      tags: ['Wix Classic', 'Velo', 'CMS'],
      url: 'https://achievegreatness.co',
      image: '/assets/achievegreatness.webp',
    },
  ],

  // Personal builds I make for fun — not client/professional work.
  // Add new experiments here over time.
  hobbies: [
    {
      slug: 'red-team-rl-simulator',
      title: 'Red Team RL Simulator',
      year: 2026,
      track: 'dev',
      featured: false,
      category: 'Reinforcement Learning · Security',
      blurb:
        'An interactive penetration-testing environment with reinforcement-learning agents trained via automated GitHub Actions pipelines, visualized through a Next.js frontend. A personal experiment in security tooling and RL.',
      tags: ['Next.js', 'GitHub Actions', 'RL', 'Visualization'],
      url: 'https://jmtchan.github.io/red-team-sim/',
      image: '/assets/redteamsim.webp',
    },
  ],

  marquee: [
    'Wix Classic', 'Wix Studio', 'Next.js', 'TypeScript', 'Tailwind', 'Prisma',
    'PostgreSQL', 'Stripe Connect', 'Cloudflare R2', 'Vercel', 'AI-Assisted', 'SEO',
  ],
};

/* ------------------------------------------------------------------ */
/*  Selectors                                                          */
/* ------------------------------------------------------------------ */

export const getContent = (mode: Mode): ModeContent => portfolio.content[mode];

export const getProjects = (mode: Mode): { featured: Project[]; other: Project[] } => {
  const projects = portfolio.projects.filter((p) => p.track === mode);
  return {
    featured: projects.filter((p) => p.featured),
    other: projects.filter((p) => !p.featured),
  };
};
