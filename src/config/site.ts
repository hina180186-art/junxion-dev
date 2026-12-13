export interface ConceptCaseStudy {
  id: string;
  slug: string;
  title: string;
  categoryLabel: string;
  problemLine: string;
  ctaLabel: string;
  badge: string;
}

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
  tagline: 'Founder-led. Custom-quoted. Built to convert.',
  whatsappNumber: '923025175801',
  email: 'hello@junxion.dev',
  instagram: '',
  linkedin: '',
  siteUrl: 'https://junxion.dev',

  telemetryPills: ['FOUNDER-LED', 'REACT + TYPESCRIPT', 'LAUNCH-READY', 'WHATSAPP-CONNECTED'],

  marqueeItems: [
    'WEBSITES THAT SELL',
    'APPS PEOPLE USE',
    'ADS THAT STOP THE SCROLL',
    'BRANDS THAT STICK',
    'SYSTEMS THAT WORK WHILE YOU SLEEP',
  ],

  concepts: [
    {
      id: 'steelkhata-ai',
      slug: 'steelkhata-ai',
      title: 'SteelKhata AI',
      categoryLabel: 'SaaS Dashboard',
      problemLine: 'Multi-branch businesses lose hours reconciling stock and cash.',
      ctaLabel: 'View Case ?',
      badge: 'Studio Concept',
    },
    {
      id: 'insta-skin-clinic',
      slug: 'insta-skin-clinic',
      title: 'Insta Skin Clinic',
      categoryLabel: 'Healthcare Website',
      problemLine: "Patients can't tell what treatments cost or how to book.",
      ctaLabel: 'View Case ?',
      badge: 'Studio Concept',
    },
    {
      id: 'apex-arena-gym',
      slug: 'apex-arena-gym',
      title: 'Apex Arena Gym',
      categoryLabel: 'Fitness Website',
      problemLine: "Gym sites show photos; they don't sell memberships.",
      ctaLabel: 'View Case ?',
      badge: 'Studio Concept',
    },
    {
      id: 'the-royal-meridian',
      slug: 'the-royal-meridian',
      title: 'The Royal Meridian',
      categoryLabel: 'Hospitality Website',
      problemLine: 'Venue enquiries get lost between a gallery and a phone call.',
      ctaLabel: 'View Case ?',
      badge: 'Studio Concept',
    },
  ] as ConceptCaseStudy[],

  pillars: [
    {
      id: 'build',
      label: 'BUILD',
      title: 'Websites, apps and automation that do real work.',
      summary:
        'Custom websites, web apps and WhatsApp systems built to turn attention into enquiries, bookings and sales.',
      ctaLabel: 'See Build ?',
      href: '/services#build',
      featured: true,
      tags: ['Custom Websites', 'Web Platforms', 'WhatsApp & AI Flows'],
    },
    {
      id: 'brand',
      label: 'BRAND',
      title: 'An identity people remember.',
      summary:
        'Logos, brand systems, posters and social media designs that make you look as good as you are.',
      ctaLabel: 'See Brand ?',
      href: '/services#brand',
      tags: ['Identity Systems', 'Posters & Print', 'Social Design Kits'],
    },
    {
      id: 'grow',
      label: 'GROW',
      title: 'Creative that earns attention.',
      summary:
        'Social media ad creatives and AI product visuals designed to stop the scroll and sell the offer.',
      ctaLabel: 'See Grow ?',
      href: '/services#grow',
      tags: ['Ad Creatives', 'AI Product Visuals'],
    },
  ] as ServicePillar[],

  philosophyCards: [
    {
      number: '01',
      title: 'Sell first, decorate second.',
      desc: "If an element doesn't help the visitor decide, it goes.",
    },
    {
      number: '02',
      title: "Fast or it doesn't ship.",
      desc: 'Slow sites lose people before they read a word.',
    },
    {
      number: '03',
      title: 'You talk to the builder.',
      desc: 'No account managers. No lost briefs.',
    },
    {
      number: '04',
      title: 'You own everything.',
      desc: 'Code, files, accounts. No lock-in.',
    },
  ],

  processSteps: [
    {
      num: '01',
      title: 'Discover',
      desc: 'A 30-minute call. I learn your business, customers and goals.',
    },
    {
      num: '02',
      title: 'Define',
      desc: 'You get a written scope, timeline and fixed quote.',
    },
    {
      num: '03',
      title: 'Design & Build',
      desc: 'You review progress at set checkpoints, not at the end.',
    },
    {
      num: '04',
      title: 'Launch & Handover',
      desc: 'I deploy, test and walk you through everything.',
    },
  ],

  fitList: {
    goodFit: [
      'You want a website or system that performs, not just exists.',
      'You want a partner, not a vendor.',
      'You value clear communication and speed.',
    ],
    notAFit: [
      'You want the cheapest option.',
      'You want a template with your logo on it.',
      'You want ten stakeholders approving every colour.',
    ],
  },

  faqs: [
    {
      q: 'How much does a project cost?',
      a: 'Every project is quoted after a short call. Scope decides the price, not a rate card. The budget range in the contact form helps me tell you quickly whether we fit.',
    },
    {
      q: 'How long does it take?',
      a: 'Landing pages: 1–2 weeks. Business websites: 3–5 weeks. Apps and automation: scoped per project. You get a dated timeline before work starts.',
    },
    {
      q: 'Who will I work with?',
      a: 'Directly with Mohid, the founder. No handoffs.',
    },
    {
      q: 'Do I own the work?',
      a: 'Yes. Code, design files and accounts transfer to you on final payment.',
    },
    {
      q: "What if I don't like the design?",
      a: 'Each project includes defined revision rounds at every approval stage, so direction is fixed early, not after launch.',
    },
    {
      q: 'How does payment work?',
      a: '50% to start, 50% on launch. Larger projects are split into milestones.',
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. Remote, across time zones, with updates on WhatsApp or email.',
    },
  ],
};

export function getWhatsappUrl(prefillText: string): string | null {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '').trim();
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(prefillText)}`;
}
