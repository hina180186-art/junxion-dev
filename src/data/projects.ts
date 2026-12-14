export type ProjectCategory = 'SaaS' | 'Healthcare' | 'Fitness' | 'Hospitality';

export interface ProjectConcept {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  status: 'concept' | 'live';
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  problem: string;
  decision: string;
  decisions: string[];
  scope: string[];
  builtWith: string;
  relatedService: {
    label: string;
    href: string;
  };
}

export const PROJECTS: ProjectConcept[] = [
  {
    slug: 'steelkhata-ai',
    title: 'SteelKhata AI',
    category: 'SaaS',
    type: 'SaaS Dashboard',
    status: 'concept',
    problem:
      'Multi-branch businesses reconcile stock and cash across spreadsheets. Errors hide until month-end.',
    decision:
      'One dashboard for inventory, finances and branch performance. Numbers first, decoration last.',
    decisions: [
      'A dedicated left rail separates Stock Ledger, Cash / Credit, and Branch Reports cleanly so financial views stay uncluttered.',
      'Top summary cards keep active yards, indexed sample SKUs, and auto-sync status legible above the main workspace.',
      'A compact Branch A, B, and C unit breakdown pairs directly with a smooth stock trend curve for fast scanning.',
    ],
    scope: [
      'SaaS dashboard UI prototype',
      'Sidebar view structure (Stock Ledger, Cash / Credit, Branch Reports)',
      'Multi-branch stock table labelled with sample data',
      'Trend curve area chart visualization',
    ],
    builtWith: 'Designed and prototyped in React + TypeScript + Tailwind CSS.',
    relatedService: {
      label: 'Apps & Web Platforms (BUILD)',
      href: '/services#build',
    },
  },
  {
    slug: 'insta-skin-clinic',
    title: 'Insta Skin Clinic',
    category: 'Healthcare',
    type: 'Clinic Website + Booking',
    status: 'concept',
    problem:
      "Patients can't tell which treatment fits them or how to book, so they leave or call.",
    decision:
      'Treatments organised by concern, with booking one tap away on every screen.',
    decisions: [
      'Editorial sans and italic serif typography softens clinical messaging while keeping consultation context scannable.',
      'A direct Consultation preview row (clearly labelled as sample data) sits immediately above a high-contrast Book Visit button.',
      'A warm cream asymmetric frame pairs visual product identity beside treatment copy with zero excess visual clutter.',
    ],
    scope: [
      'Clinic landing module & booking callout prototype',
      'Consultation & sample data summary row',
      'High-contrast Book Visit action trigger',
      'Warm cream palette & custom SVG skincare bottle artwork',
    ],
    builtWith: 'Designed and prototyped in React + TypeScript + Tailwind CSS.',
    relatedService: {
      label: 'Websites & Automation Systems (BUILD)',
      href: '/services#build',
    },
  },
  {
    slug: 'apex-arena-gym',
    title: 'Apex Arena Gym',
    category: 'Fitness',
    type: 'Fitness Website',
    status: 'concept',
    problem: 'Gym sites show photos but make pricing and programmes hard to find.',
    decision:
      'Membership plans and programmes sit above the fold, with a join action on every section.',
    decisions: [
      'High-contrast obsidian surfaces paired with terracotta and warm champagne highlight membership intent ahead of photo sliders.',
      'Above-the-fold portal headline ("Train with a clear plan.") leads directly into side-by-side plan options.',
      'Monthly Pass and Coached Tier cards pair structured access summaries with an immediate Join Trial action.',
    ],
    scope: [
      'Dark-ground membership portal prototype',
      'Above-the-fold conversion headline & portal header',
      'Two-column Monthly Pass and Coached Tier sample tier cards',
      'Direct Join Trial action styling',
    ],
    builtWith: 'Designed and prototyped in React + TypeScript + Tailwind CSS.',
    relatedService: {
      label: 'Conversion Websites (BUILD)',
      href: '/services#build',
    },
  },
  {
    slug: 'the-royal-meridian',
    title: 'The Royal Meridian',
    category: 'Hospitality',
    type: 'Hospitality Website',
    status: 'concept',
    problem: 'Venue enquiries stall between a photo gallery and a phone call.',
    decision:
      'Each space gets its own page with capacity, use cases and a direct enquiry form.',
    decisions: [
      'Architectural SVG arch linework over a dark warm backdrop establishes hospitality character without bloated media.',
      'Serif display typography pairs directly with a floating Direct Venue Brief card pinned to the right edge of the hero.',
      'Browser header bar links Venue Spaces & Inquiry cues directly to a Capacity & Date Check brief action.',
    ],
    scope: [
      'Hospitality hero & venue inquiry prototype',
      'Custom SVG colonnade arch illustration',
      'Pinned Direct Venue Brief (Capacity & Date Check) action card',
      'Bronze, deep obsidian & warm ivory editorial visual system',
    ],
    builtWith: 'Designed and prototyped in React + TypeScript + Tailwind CSS.',
    relatedService: {
      label: 'Websites & Enquiry Flows (BUILD)',
      href: '/services#build',
    },
  },
];
