import { FileText, Link2, MapPin, Search, TrendingUp } from 'lucide-react';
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
      name: 'SEO & Google Growth',
      item: 'https://junxion.dev/services/seo-google-growth',
    },
  ],
};

function SeoHeroStage() {
  return (
    <div className="relative mx-auto max-w-5xl rounded-[28px] border border-white/15 bg-[#0D0F0B] p-4 shadow-[0_36px_90px_rgba(0,0,0,0.85)] sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] text-pureWhite/50">Example Search Preview</span>
        <span className="rounded-full bg-electricLime/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-electricLime">
          Google Search &amp; Maps
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* SERP mockup */}
        <div className="rounded-2xl border border-white/10 bg-[#151813] p-5 md:col-span-7">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs text-pureWhite/85">
            <Search className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
            <span>best clinic in gujranwala</span>
          </div>

          <div className="mt-4 rounded-xl border border-electricLime/45 bg-electricLime/[0.08] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-electricLime">Your Business Website</span>
              <span className="rounded-full bg-electricLime px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
                Top Result Goal
              </span>
            </div>
            <p className="mt-1.5 font-display text-base font-bold text-pureWhite">
              Modern Care Clinic — Book on WhatsApp Today
            </p>
            <p className="mt-1 text-xs text-pureWhite/65">
              Fast mobile website with clear treatments, directions, and direct booking.
            </p>
          </div>

          <div className="mt-3 space-y-2 opacity-40" aria-hidden="true">
            <div className="h-3 w-2/3 rounded-full bg-white/15" />
            <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>

        {/* Traffic trend + Maps pack */}
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#151813] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-pureWhite">Organic Visibility Trend</span>
              <TrendingUp className="h-4 w-4 text-electricLime" aria-hidden="true" />
            </div>
            <svg viewBox="0 0 240 68" className="mt-3 h-16 w-full" aria-hidden="true">
              <path
                d="M4 58 C 40 54, 72 44, 108 38 C 148 30, 178 18, 236 8"
                fill="none"
                stroke="#D7F36A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="236" cy="8" r="4" fill="#D7F36A" />
            </svg>
            <p className="font-mono text-[9.5px] text-pureWhite/45">
              Illustrative growth direction — not guaranteed data
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#151813] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-pureWhite">
              <MapPin className="h-4 w-4 text-electricLime" aria-hidden="true" />
              <span>Google Maps Local Pack</span>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[11px] text-pureWhite/70">
              <div className="flex justify-between rounded-lg bg-electricLime/12 px-3 py-1.5 text-electricLime font-semibold">
                <span>1. Your Business</span>
                <span>Open</span>
              </div>
              <div className="flex justify-between rounded-lg bg-white/[0.04] px-3 py-1.5">
                <span>2. Local Competitor</span>
                <span className="opacity-50">—</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PILLARS = [
  {
    num: '01',
    badge: 'Maps & Near Me',
    title: 'Local SEO & Google Maps',
    description: 'Optimize your Google Business Profile and local signals so nearby customers call first.',
  },
  {
    num: '02',
    badge: 'Keywords',
    title: 'On-Page SEO & Content',
    description: 'Clear titles, headings, service pages, and intent-led copy aligned to real searches.',
  },
  {
    num: '03',
    badge: 'Core Web Vitals',
    title: 'Technical SEO & Speed',
    description: 'Clean indexing, XML sitemaps, schema markup, and fast mobile page performance.',
  },
  {
    num: '04',
    badge: 'Strategy',
    title: 'Competitor & Keyword Mapping',
    description: 'Identify high-intent local and product searches your buyers actually type.',
  },
];

const FEATURES = [
  {
    icon: MapPin,
    title: 'Google Maps Prominence',
    description: 'Structured NAP consistency, categories, and service area signals for local discovery.',
  },
  {
    icon: Search,
    title: 'High-Intent Buyer Traffic',
    description: 'Focus on searches from people actively looking to book, buy, or call — not vanity clicks.',
  },
  {
    icon: FileText,
    title: 'Transparent Reporting',
    description: 'Clear monthly summaries of indexed pages, rankings, traffic, and action items.',
  },
  {
    icon: Link2,
    title: 'Clean White-Hat Setup',
    description: 'Sustainable citations, internal linking, and ethical SEO practices — zero spam tactics.',
  },
];

const STEPS = [
  { num: '01', title: 'SEO Audit', description: 'Baseline review of speed, indexing, and quick wins.' },
  { num: '02', title: 'Keyword Mapping', description: 'Target queries matched to each key service page.' },
  { num: '03', title: 'On-Page & Speed Fixes', description: 'Metadata, schema, headings, and mobile polish.' },
  { num: '04', title: 'Local Maps Setup', description: 'Google Business Profile and local citation alignment.' },
  { num: '05', title: 'Content & Reporting', description: 'Ongoing refinement and transparent progress tracking.' },
];

const FAQS = [
  {
    q: 'How long does SEO take to show results?',
    a: 'Technical fixes and Google Business Profile improvements can show movement within weeks, while competitive keyword rankings typically compound over 3–6 months.',
  },
  {
    q: 'What is Local SEO and do I need it?',
    a: 'If customers visit your clinic, gym, shop, or restaurant in a specific city, Local SEO helps your business show up when people search "near me" on Google and Maps.',
  },
  {
    q: 'Do you write the page content for us?',
    a: 'Yes — we can structure and draft clear, search-friendly service page copy tailored to your real offerings and approved by you before publishing.',
  },
  {
    q: 'What monthly reporting do you provide?',
    a: 'You receive a plain-English summary covering Search Console clicks, indexing health, key term trends, and the next month’s priorities.',
  },
];

export function SeoGoogleGrowth() {
  return (
    <>
      <SeoHead
        title="SEO & Google Growth | JUNXION Digital Studio"
        description="Local SEO, Google Maps visibility, on-page optimization, and technical speed foundations to help local and global businesses get found on Google."
        canonicalPath="/services/seo-google-growth"
        jsonLd={SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="04 · Services · SEO & Google Growth"
          titleLine1="Rank on Google."
          titleItalic="Get found when they search."
          description="Put your clinic, shop, or local business in front of high-intent buyers already searching on Google Search and Maps."
          primaryCtaLabel="Get an SEO audit"
          whatsappMessage="Hi JUNXION, I'd like an SEO audit for my website."
          bottomStage={<SeoHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="SEO Pillars"
          heading="Sub-Niches & SEO Pillars"
          items={PILLARS}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Foundation"
          heading="Built for Organic Growth"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="The Method"
          heading="Our SEO Method"
          steps={STEPS}
        />

        <ServiceFaqSection heading="SEO FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Ready to grow your"
          italicWord="Google visibility?"
          subtext="Send your website URL and city — we'll reply within 24 hours with clear next steps."
          primaryLabel="Request SEO Audit"
          whatsappMessage="Hi JUNXION, I want to improve my Google rankings and Maps visibility."
        />
      </main>
    </>
  );
}
