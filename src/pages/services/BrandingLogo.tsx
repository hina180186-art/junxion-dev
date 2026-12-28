import { motion } from 'framer-motion';
import { BookOpen, Layers, Palette, ShieldCheck } from 'lucide-react';
import { buildServiceJsonLd, SeoHead } from '../../components/SeoHead';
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

const PALETTE_SWATCHES = [
  { name: 'Obsidian Ink', role: 'Background & Contrast', hex: '#141512', bg: '#141512', dark: true },
  { name: 'Electric Lime', role: 'Primary Action Accent', hex: '#D7F36A', bg: '#D7F36A', dark: false },
  { name: 'Warm Canvas', role: 'Clean Light Sections', hex: '#F4F1E9', bg: '#F4F1E9', dark: false },
  { name: 'Graphite Slate', role: 'Cards & Borders', hex: '#2B2E26', bg: '#2B2E26', dark: true },
];

function BrandingHeroStage() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto max-w-5xl rounded-[30px] border border-white/15 bg-gradient-to-br from-[#161913] to-[#0B0C09] p-5 shadow-[0_40px_100px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.16)] sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-pureWhite/55">
          Brand Identity Specification Sheet
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
          Example Kit · Web &amp; Print
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 1. Typography System */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141712] p-5 lg:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            01 · Typography
          </span>
          <div className="mt-4">
            <p className="font-display text-5xl font-bold tracking-[-0.04em] text-pureWhite">
              Aa Bb
            </p>
            <p className="mt-1 font-serif text-xl italic text-electricLime">
              Editorial Emphasis
            </p>
          </div>
          <div className="mt-5 space-y-1.5 border-t border-white/10 pt-3 text-[11px] text-pureWhite/70">
            <div className="flex justify-between">
              <span className="text-pureWhite/45">Headings</span>
              <span className="font-semibold text-pureWhite">Space Grotesk Bold</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pureWhite/45">Accents</span>
              <span className="font-semibold text-pureWhite">Instrument Serif</span>
            </div>
            <div className="flex justify-between">
              <span className="text-pureWhite/45">Body</span>
              <span className="font-semibold text-pureWhite">DM Sans</span>
            </div>
          </div>
        </div>

        {/* 2. Logo Mark Construction (Light + Dark + App Icon) */}
        <div className="flex flex-col justify-between rounded-2xl border border-electricLime/35 bg-gradient-to-br from-electricLime/[0.11] to-[#11140E] p-5 lg:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            02 · Logo Marks
          </span>

          <div className="my-5 flex flex-col items-center justify-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-electricLime/50 bg-ink shadow-[0_0_32px_rgba(215,243,106,0.28)]">
              {/* Subtle geometric anchor lines */}
              <span aria-hidden="true" className="absolute inset-x-2 top-1/2 h-[1px] bg-white/10" />
              <span aria-hidden="true" className="absolute inset-y-2 left-1/2 w-[1px] bg-white/10" />
              <motion.span
                animate={{ rotate: [45, 135, 45] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-10 w-10 rounded-lg border-2 border-electricLime"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[9px]">
            <div className="rounded-lg bg-ink py-1.5 text-pureWhite ring-1 ring-white/15">Dark</div>
            <div className="rounded-lg bg-warmCanvas py-1.5 font-bold text-ink">Light</div>
            <div className="rounded-lg bg-electricLime py-1.5 font-bold text-ink">Icon</div>
          </div>
        </div>

        {/* 3. Real Labeled Color Palette Swatches */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141712] p-5 lg:col-span-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            03 · Brand Palette
          </span>
          <div className="mt-4 space-y-2.5">
            {PALETTE_SWATCHES.map((s) => (
              <div
                key={s.hex}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-2"
              >
                <span
                  aria-hidden="true"
                  className="h-9 w-9 shrink-0 rounded-lg ring-1 ring-white/20"
                  style={{ backgroundColor: s.bg }}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-pureWhite">{s.name}</p>
                  <p className="truncate text-[10px] text-pureWhite/55">{s.role}</p>
                </div>
                <span className="font-mono text-[10px] font-semibold text-electricLime">
                  {s.hex}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const DELIVERABLES = [
  {
    num: '01',
    badge: 'Identity',
    title: 'Custom Logo Design',
    description: 'Distinct geometric or wordmark logos delivered in SVG, PNG, and PDF vector formats.',
  },
  {
    num: '02',
    badge: 'Brand Book',
    title: 'Complete Brand Identity Kit',
    description: 'Fonts, exact hex color codes, logo variations, and simple usage rules.',
  },
  {
    num: '03',
    badge: 'Social',
    title: 'Social Media Post Templates',
    description: 'Editable templates so Instagram, Facebook, and WhatsApp visuals stay unified.',
  },
  {
    num: '04',
    badge: 'Print',
    title: 'Print & Packaging Design',
    description: 'Business cards, flyers, signage, and packaging files ready for local print houses.',
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Instant Trust',
    description: 'Look sharp and established across your website, shopfront, and social pages from day one.',
  },
  {
    icon: Layers,
    title: 'Consistent Social Feed',
    description: 'Reusable post and story templates make every promotion unmistakably yours.',
  },
  {
    icon: Palette,
    title: 'Web & Print Files',
    description: 'Crisp vector formats delivered ready for websites, signage, and packaging.',
  },
  {
    icon: BookOpen,
    title: 'Simple Brand Guide',
    description: 'Clear reference sheet showing exact colors, fonts, and safe logo placement.',
  },
];

const STEPS = [
  { num: '01', title: 'Discovery Brief', description: 'Audience, tone, and visual references aligned.' },
  { num: '02', title: 'Logo Directions', description: 'Focused initial mark concepts created for review.' },
  { num: '03', title: 'Refinement & Type', description: 'Polish chosen mark and finalize font pairing.' },
  { num: '04', title: 'Palette & Templates', description: 'Build swatch rules, social kits, and print layouts.' },
  { num: '05', title: 'Final Handover', description: 'Editable vector files and brand guide delivered.' },
];

const FAQS = [
  {
    q: 'What do I receive in the final brand kit?',
    a: 'Crisp vector files (SVG/PDF), transparent PNGs in light and dark versions, exact color codes, font pairings, and a concise usage guide.',
  },
  {
    q: 'How many logo concepts do you provide?',
    a: 'We share focused, well-developed directions (exact count confirmed in your written quote) and refine your chosen one.',
  },
  {
    q: 'Can you refresh an existing logo?',
    a: 'Yes — we modernize dated marks, refine colors, and create a cohesive digital kit while preserving what customers know.',
  },
  {
    q: 'Are social media templates editable?',
    a: 'Yes. Every template is delivered in easy-to-edit formats so you can update headlines and photos anytime.',
  },
];

export function BrandingLogo() {
  return (
    <>
      <SeoHead
        title="Logo Design & Brand Identity Studio in Gujranwala, Pakistan | JUNXION"
        description="Custom logo design, complete brand identity kits, color & typography systems, and social media post templates crafted in Gujranwala, Pakistan."
        canonicalPath="/services/branding-logo"
        jsonLd={[SCHEMA, ...buildServiceJsonLd({
          name: 'Branding & Logo Design',
          description: 'Custom logos, complete brand identity kits, social media templates, and print-ready packaging design.',
          path: '/services/branding-logo',
          faqs: FAQS,
        })]}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="06 · Services · Branding, Logo & Social"
          titleLine1="Distinctive brand identity"
          titleItalic="built for impact."
          description="Custom logos, labeled color palettes, font systems, and social templates that make your business look memorable everywhere."
          primaryCtaLabel="Get branding package"
          whatsappMessage="Hi JUNXION, I'd like a quote for logo and brand identity design."
          bottomStage={<BrandingHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="Deliverables"
          heading="What's inside a brand package"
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
