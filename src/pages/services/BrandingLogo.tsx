import { BookOpen, Layers, Palette, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import {
  ServiceFaqSection,
  ServiceFeaturesCreamSection,
  ServiceHeroShell,
  ServiceLimeCtaBand,
  ServiceSubNichesSection,
  ServiceTimelineSection,
} from '../../components/services/ServicePageParts';

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://junxion.dev/services' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Branding & Logo Design',
      item: 'https://junxion.dev/services/branding-logo',
    },
  ],
};

function BrandingHeroStage() {
  return (
    <div className="relative mx-auto max-w-5xl rounded-[28px] border border-white/15 bg-[#0D0F0B] p-5 shadow-[0_36px_90px_rgba(0,0,0,0.85)] sm:p-7">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Typography specimen */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151813] p-5 md:col-span-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            Typography System
          </span>
          <p className="mt-4 font-display text-6xl font-bold tracking-[-0.04em] text-pureWhite">
            Aa
          </p>
          <p className="mt-2 font-serif text-xl italic text-pureWhite/70">
            Display &amp; Editorial Pairing
          </p>
        </div>

        {/* Geometric mark centerpiece */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-electricLime/35 bg-gradient-to-br from-electricLime/[0.12] to-[#121410] p-6 md:col-span-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-electricLime/50 bg-ink shadow-[0_0_32px_rgba(215,243,106,0.25)]">
            <span className="h-10 w-10 rotate-45 rounded-lg border-2 border-electricLime" />
          </div>
          <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-electricLime">
            Vector Brand Mark
          </span>
        </div>

        {/* Color swatches */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151813] p-5 md:col-span-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-pureWhite/55">
            Palette
          </span>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-ink ring-1 ring-white/15" />
            <div className="h-14 rounded-xl bg-electricLime" />
            <div className="h-14 rounded-xl bg-warmCanvas" />
            <div className="h-14 rounded-xl bg-[#2B2E26]" />
          </div>
          <span className="mt-3 font-mono text-[9.5px] text-pureWhite/45">Print &amp; Web Ready</span>
        </div>
      </div>
    </div>
  );
}

const DELIVERABLES = [
  {
    num: '01',
    badge: 'Identity',
    title: 'Custom Logo Design',
    description: 'Distinct geometric or typographic marks delivered cleanly in SVG, PNG, and PDF vector formats.',
  },
  {
    num: '02',
    badge: 'Brand Book',
    title: 'Complete Brand Identity Kit',
    description: 'Typography hierarchy, exact color codes, spacing rules, and clear usage guidelines.',
  },
  {
    num: '03',
    badge: 'Social',
    title: 'Social Media Post Templates',
    description: 'Editable templates so Instagram, Facebook, and WhatsApp visuals always look unified.',
  },
  {
    num: '04',
    badge: 'Physical',
    title: 'Print & Packaging Design',
    description: 'Business cards, flyers, signage, and clean packaging layouts ready for local print houses.',
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Instant Professional Trust',
    description: 'Look cohesive and established across your website, signage, and social profiles from day one.',
  },
  {
    icon: Layers,
    title: 'Consistent Social Presence',
    description: 'Templates ensure every post, story, and offer banner feels unmistakably like your brand.',
  },
  {
    icon: Palette,
    title: 'Ready for Web & Print',
    description: 'High-resolution vector files delivered cleanly for both digital screens and physical print.',
  },
  {
    icon: BookOpen,
    title: 'Clear Brand Guide',
    description: 'Practical reference sheet covering fonts, hex codes, and safe logo placement.',
  },
];

const STEPS = [
  { num: '01', title: 'Discovery Brief', description: 'Audience, tone, and visual references aligned.' },
  { num: '02', title: 'Logo Exploration', description: 'Initial mark directions crafted with intent.' },
  { num: '03', title: 'Refinement & Type', description: 'Polish chosen direction and pair typography.' },
  { num: '04', title: 'Kit & Templates', description: 'Build colors, social templates, and print files.' },
  { num: '05', title: 'Vector Handover', description: 'All editable sources and brand guide delivered.' },
];

const FAQS = [
  {
    q: 'What do I receive in the final brand kit?',
    a: 'You receive crisp vector files (SVG/PDF), transparent PNGs in light and dark variants, exact color codes, font pairings, and a concise usage guide.',
  },
  {
    q: 'How many logo concepts do you provide?',
    a: 'We present focused, well-crafted directions (exact count confirmed in your written quote) and refine your selected direction until it feels right.',
  },
  {
    q: 'Can you redesign an existing brand?',
    a: 'Yes — we can modernize dated logos, tighten color palettes, and build clean digital systems while keeping what customers already recognize.',
  },
  {
    q: 'Are the social media templates editable?',
    a: 'Yes. Templates are handed over in easy-to-edit formats so your team can swap headlines and photos without starting from scratch.',
  },
];

export function BrandingLogo() {
  return (
    <>
      <SeoHead
        title="Branding & Logo Design | JUNXION Digital Studio"
        description="Custom logos, complete brand identity kits, editable social media templates, and print-ready packaging design for growing brands."
        canonicalPath="/services/branding-logo"
        jsonLd={SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="06 · Services · Branding, Logo & Social"
          titleLine1="Distinctive brand identity"
          titleItalic="built for impact."
          description="Custom logos, complete brand kits, and social post templates that make local and international brands look sharp everywhere."
          primaryCtaLabel="Get branding package"
          whatsappMessage="Hi JUNXION, I'd like a quote for logo and brand identity design."
          bottomStage={<BrandingHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="Deliverables"
          heading="Sub-Niches & Brand Deliverables"
          items={DELIVERABLES}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Value"
          heading="Why Brand Identity Matters"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="Process"
          heading="Our Branding Process"
          steps={STEPS}
        />

        <ServiceFaqSection heading="Branding FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Let's craft an"
          italicWord="unforgettable identity."
          subtext="Share your business name and vision — get a clear written quote within 24 hours."
          whatsappMessage="Hi JUNXION, I want to start a logo or branding project."
        />
      </main>
    </>
  );
}
