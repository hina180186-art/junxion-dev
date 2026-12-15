export type ProjectCategory = 'SaaS' | 'Healthcare' | 'Fitness' | 'Hospitality';

export interface ProjectConcept {
  slug: string;
  title: string;
  category: ProjectCategory;
  type: string;
  status: 'concept' | 'live';
  visualDirection: string;
  typographyNote: string;
  paletteTokens: string[];
  clientName?: string;
  year?: string;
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
    type: 'SaaS Operations Platform',
    status: 'concept',
    visualDirection: 'High-clarity industrial ledger UI on crisp cool-ivory surfaces',
    typographyNote: 'Plus Jakarta Sans tabular UI paired with JetBrains Mono branch telemetry',
    paletteTokens: ['#123C2D', '#FAF8F3', '#0B0F0D', '#B54D28'],
    problem:
      'Multi-branch businesses reconcile stock and cash across scattered spreadsheets, hiding discrepancies until month-end.',
    decision:
      'Unify stock ledger, branch output, and inventory velocity in a clean single-pane workspace built for daily speed.',
    decisions: [
      'A dedicated left rail separates Stock Ledger, Cash / Credit, and Branch Reports so operational views remain focused.',
      'Top summary cards keep active yards, indexed sample SKUs, and auto-sync status legible above the main table.',
      'Branch A, B, and C breakdowns sit beside a clean velocity curve so managers spot inventory swings immediately.',
    ],
    scope: [
      'Desktop + mobile responsive SaaS interface direction',
      'Navigation structure across Stock, Cash, and Branch views',
      'Multi-branch ledger table clearly labelled as sample data',
      'SVG velocity curve and compact mobile supervisor card',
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
    type: 'Clinical Brand & Booking Site',
    status: 'concept',
    visualDirection: 'Warm apothecary editorial aesthetic balancing calm trust with booking clarity',
    typographyNote: 'Fraunces editorial italic headings paired with clean Plus Jakarta Sans copy',
    paletteTokens: ['#FAF8F3', '#F2EDE2', '#B54D28', '#123C2D'],
    problem:
      "Patients struggle to tell which clinical treatment fits their skin concern or where to book, causing them to leave before enquiring.",
    decision:
      'Lead with concern-first treatment categories, transparent consultation guidance, and a clear booking path.',
    decisions: [
      'Editorial sans and italic serif typography softens clinical messaging while keeping treatment guidance easy to scan.',
      'Interactive concern chips sit directly alongside consultation context and a clear Book Visit call to action.',
      'Custom vector apothecary vessel illustration and warm ivory surfaces create distinct hospitality-grade warmth.',
    ],
    scope: [
      'Editorial clinic landing architecture & visual identity',
      'Concern-grouped treatment selector & sample consultation summary',
      'Accessible mobile-first Book Visit conversion flow',
      'Custom warm-ivory palette and SVG botanical artwork',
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
    type: 'Athletic Club & Membership Site',
    status: 'concept',
    visualDirection: 'Bold dark athletic editorial with kinetic contrast and clear tier hierarchy',
    typographyNote: 'Tight-tracked bold display sans paired with crisp mono timetable labels',
    paletteTokens: ['#0B0F0D', '#B54D28', '#D4B996', '#FAF8F3'],
    problem:
      'Fitness club websites bury membership structure, coaching programmes, and trial signups behind noisy photo sliders.',
    decision:
      'Bring programmes, daily schedule cues, and side-by-side membership passes directly above the fold.',
    decisions: [
      'Deep obsidian grounds contrasted with terracotta and warm champagne draw focus straight to membership action.',
      'Above-the-fold portal headline pairs with daily Strength Lab and Conditioning schedule indicators.',
      'Monthly Pass and Coached Tier cards sit cleanly side by side ahead of a prominent Join Trial action.',
    ],
    scope: [
      'High-contrast athletic web direction & membership flow',
      'Training programme & timetable preview module',
      'Side-by-side Monthly Pass vs. Coached Tier sample comparison',
      'Mobile-ready quick trial enrollment UI',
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
    type: 'Hospitality & Event Venue Site',
    status: 'concept',
    visualDirection: 'Espresso-dark colonnade architecture with classical serif prestige',
    typographyNote: 'Fraunces display serif paired with refined champagne architectural hairline geometry',
    paletteTokens: ['#17130E', '#D4B996', '#FAF8F3', '#B54D28'],
    problem:
      'Event venue prospects drop off between passive photo galleries and slow, unclear private booking forms.',
    decision:
      'Present architectural spaces with instant capacity cues and a direct venue enquiry module in view.',
    decisions: [
      'Architectural SVG colonnade arches over a dark warm backdrop communicate venue stature without heavy downloads.',
      'Classical display serif lettering sits beside an editorial Direct Venue Brief card pinned in the hero.',
      'Suite options and Capacity & Date Check controls keep private event enquiries structured from step one.',
    ],
    scope: [
      'Hospitality hero direction & architectural venue framing',
      'Custom SVG colonnade arch composition',
      'Direct Venue Brief capacity & date check module',
      'Antique bronze, obsidian & warm ivory visual language',
    ],
    builtWith: 'Designed and prototyped in React + TypeScript + Tailwind CSS.',
    relatedService: {
      label: 'Websites & Enquiry Flows (BUILD)',
      href: '/services#build',
    },
  },
];
