export interface ServicePillar {
  id: 'build' | 'brand' | 'grow';
  label: string;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
  featured?: boolean;
  tags: string[];
}

export type BudgetCurrency = 'PKR' | 'USD';

/**
 * Editable budget brackets for /contact Step 2.
 * Owner can update any range label here without touching form logic.
 */
export const BUDGET_OPTIONS_BY_CURRENCY: Record<BudgetCurrency, readonly string[]> = {
  PKR: [
    'Under Rs. 25,000',
    'Rs. 25,000–75,000',
    'Rs. 75,000–200,000',
    'Rs. 200,000–500,000',
    'Rs. 500,000+',
    'Not sure yet',
  ],
  USD: [
    'Under $1,500',
    '$1,500–$3,000',
    '$3,000–$7,500',
    '$7,500–$15,000',
    '$15,000+',
    'Not sure yet',
  ],
};

/**
 * Single source of truth for aligned service taxonomy across Home, Services,
 * Contact, Footer, SEO structured data, and public/llms.txt.
 */
export const SERVICE_TAXONOMY = {
  build: [
    'Website Design & Development',
    'E-commerce Stores',
    'Apps & Web Platforms',
    'Automation & WhatsApp Systems',
  ],
  brand: [
    'Branding & Logo Systems',
    'Social Media & Print Creatives',
  ],
  grow: [
    'Technical & On-Page SEO Foundations',
    'Ad Creatives for Meta & Google',
    'AI Product Visuals',
  ],
} as const;

export const SITE_CONFIG = {
  studioName: 'JUNXION DIGITAL STUDIO',
  directorName: 'Muhammad Mohid',
  directorTitle: 'Founder & Creative Technical Director',
  tagline: 'Digital studio engineering custom websites, stores, web apps, brand systems, and WhatsApp automation.',
  whatsappNumber: '923025175801',
  whatsappDisplay: '+92 302 5175801',
  whatsappDirectUrl: 'https://wa.me/923025175801',
  email: 'hello@junxion.dev',
  location: 'Gujranwala, Pakistan',
  coverage: 'Serving Clients Worldwide',
  instagram: '',
  linkedin: '',
  siteUrl: 'https://junxion.dev',

  /** Social links rendered in the footer only when entries exist */
  socialLinks: [] as Array<{ label: string; href: string }>,

  /** Configurable live studio availability status */
  availability: {
    showIndicator: true,
    acceptingProjects: true,
    badgeLabel: 'Booking new projects',
    unavailableLabel: 'By Enquiry',
    studioLocationLine: 'Gujranwala, Pakistan',
    studioCoverageLine: 'Serving Clients Worldwide',
    studioModelLine: 'Direct Delivery',
    studioScopeLine: 'Custom Written Scope',
  },

  telemetryPills: ['DIRECT-LED', 'REACT + TYPESCRIPT', 'LAUNCH-READY', 'WHATSAPP-CONNECTED'],

  marqueeItems: [
    'WEBSITES THAT CONVERT',
    'CUSTOM WEB & MOBILE APPS',
    'SEARCH-READY ARCHITECTURE',
    'AI ADS THAT STOP THE SCROLL',
    'WHATSAPP SYSTEMS THAT WORK 24/7',
  ],

  pillars: [
    {
      id: 'build',
      label: 'BUILD',
      title: 'Websites, stores, apps & automation.',
      summary:
        'Custom-coded digital products built to turn attention into enquiries, bookings, and sales.',
      ctaLabel: 'Explore BUILD',
      href: '/services#build',
      featured: true,
      tags: [...SERVICE_TAXONOMY.build],
    },
    {
      id: 'brand',
      label: 'BRAND',
      title: 'Identity systems built to stick.',
      summary:
        'Logo marks, typography systems, posters, and social media creatives delivered ready to publish.',
      ctaLabel: 'Explore BRAND',
      href: '/services#brand',
      tags: [...SERVICE_TAXONOMY.brand],
    },
    {
      id: 'grow',
      label: 'GROW',
      title: 'SEO foundations & ad creatives.',
      summary:
        'Search-ready technical foundations, ad creatives for Meta & Google, and AI product visuals (creative production only).',
      ctaLabel: 'Explore GROW',
      href: '/services#grow',
      tags: [...SERVICE_TAXONOMY.grow],
    },
  ] as ServicePillar[],

  philosophyCards: [
    {
      number: '01',
      title: 'Clarity before decoration.',
      desc: "If an element doesn't help the visitor understand and act, it goes.",
    },
    {
      number: '02',
      title: "Fast or it doesn't ship.",
      desc: 'Clean code and lightweight assets respect your visitors’ time.',
    },
    {
      number: '03',
      title: 'Single point of accountability.',
      desc: 'Clear communication directly with the team overseeing strategy and engineering.',
    },
    {
      number: '04',
      title: 'Clear deliverables.',
      desc: 'Every deliverable, milestone, and licensing term is written upfront.',
    },
  ],

  processSteps: [
    {
      num: '01',
      title: 'Discover',
      desc: 'An introductory call to learn your business, customers, and technical needs.',
    },
    {
      num: '02',
      title: 'Define',
      desc: 'You receive a written scope covering deliverables, checkpoints, and project proposal.',
    },
    {
      num: '03',
      title: 'Design & Build',
      desc: 'You review real progress at agreed checkpoints rather than waiting until the end.',
    },
    {
      num: '04',
      title: 'Launch & Handover',
      desc: 'Deployment, mobile verification, and clean walkthrough of your finished project.',
    },
  ],

  fitList: {
    goodFit: [
      'You want a website or system engineered around clear business goals.',
      'You value a direct working relationship with the team leading your product.',
      'You care about clear communication and thoughtful craft.',
    ],
    notAFit: [
      'Lowest price is the only deciding factor.',
      'You want an off-the-shelf template with minor swaps.',
      'You require a multi-layer committee approving every detail.',
    ],
  },

  faqs: [
    {
      q: 'How are projects scoped and priced?',
      a: 'Every project is custom-quoted after an initial conversation. Scope and complexity determine the proposal—not a generic rate card.',
    },
    {
      q: 'How are delivery timelines planned?',
      a: 'Timelines depend on complexity and scope. Once we review your brief together, you receive an agreed milestone schedule before work starts.',
    },
    {
      q: 'Who will I work with?',
      a: 'Every project is led by a creative and technical director from the first call to launch. You always know who is responsible, and you can reach us directly on WhatsApp, phone or email.',
    },
    {
      q: 'What does handover include?',
      a: 'Clean production code, agreed project files, and onboarding notes as defined in your project scope.',
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. Remote collaboration across time zones with updates over WhatsApp or email.',
    },
  ],
};

export function getWhatsappUrl(prefillText?: string): string | null {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '').trim();
  if (!num) return null;
  if (!prefillText) return `https://wa.me/${num}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(prefillText)}`;
}
