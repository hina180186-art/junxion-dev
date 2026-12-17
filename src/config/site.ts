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

export const SITE_CONFIG = {
  studioName: 'JUNXION DIGITAL STUDIO',
  directorName: 'Mr. Mohid',
  tagline: 'Digital studio engineering custom websites, apps, AI ads and automation.',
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
    studioModelLine: 'Senior-Led Delivery',
    studioScopeLine: 'Custom Written Scope',
  },

  telemetryPills: ['SENIOR-LED', 'REACT + TYPESCRIPT', 'LAUNCH-READY', 'WHATSAPP-CONNECTED'],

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
      title: 'Websites, apps and automation that do real work.',
      summary:
        'Custom websites, web apps and WhatsApp systems built to turn attention into enquiries, bookings and sales.',
      ctaLabel: 'See Build →',
      href: '/services#build',
      featured: true,
      tags: ['Custom Websites', 'Web Platforms', 'WhatsApp & AI Flows'],
    },
    {
      id: 'brand',
      label: 'BRAND',
      title: 'An identity people remember.',
      summary:
        'Logos, brand systems, posters and social media designs that look consistent across every customer touchpoint.',
      ctaLabel: 'See Brand →',
      href: '/services#brand',
      tags: ['Identity Systems', 'Posters & Print', 'Social Design Kits'],
    },
    {
      id: 'grow',
      label: 'GROW',
      title: 'Creative that earns attention.',
      summary:
        'Social media ad creatives and AI product visuals designed to communicate the offer clearly.',
      ctaLabel: 'See Grow →',
      href: '/services#grow',
      tags: ['Ad Creatives', 'AI Product Visuals'],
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
      'You value a direct working relationship with senior engineering.',
      'You care about clear communication and thoughtful craft.',
    ],
    notAFit: [
      'Price is your only decision criteria.',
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
      a: 'Every project is led by a senior creative and technical director from the first call to launch. You always know who is responsible, and you can reach us directly on WhatsApp, phone or email.',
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
