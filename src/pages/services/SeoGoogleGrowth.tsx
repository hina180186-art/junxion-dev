import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Link2, MapPin, Search, TrendingUp } from 'lucide-react';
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
      name: 'SEO & Google Growth',
      item: 'https://junxion.dev/services/seo-google-growth',
    },
  ],
};

const SEARCH_QUERIES = [
  'best clinic near me',
  'shopify store setup pakistan',
  'modern gym in gujranwala',
];

function SeoHeroStage() {
  const [queryIdx, setQueryIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setQueryIdx((prev) => (prev + 1) % SEARCH_QUERIES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto max-w-5xl overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-[#141711] via-[#0D0F0B] to-[#080907] p-4 shadow-[0_40px_100px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.16)] sm:p-6"
    >
      {/* Top chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-pureWhite/55">
            Search Visibility Preview
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/45 bg-electricLime/12 px-3 py-1 font-mono text-[10px] font-bold text-electricLime">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-electricLime" />
          Google Search &amp; Maps
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Live Cycling Search Bar + #1 Result */}
        <div className="rounded-2xl border border-white/10 bg-[#141712] p-5 lg:col-span-7">
          <div className="flex items-center gap-2.5 rounded-full border border-electricLime/35 bg-black/50 px-4 py-2.5 text-sm text-pureWhite shadow-[0_0_24px_-8px_rgba(215,243,106,0.3)]">
            <Search className="h-4 w-4 shrink-0 text-electricLime" aria-hidden="true" />
            <motion.span
              key={queryIdx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="truncate font-medium"
            >
              {SEARCH_QUERIES[queryIdx]}
            </motion.span>
            <span className="ml-auto h-4 w-[2px] animate-pulse rounded bg-electricLime" aria-hidden="true" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-4 rounded-2xl border border-electricLime/55 bg-gradient-to-br from-electricLime/[0.13] via-[#1B2116] to-[#11140E] p-4 shadow-[0_0_32px_-12px_rgba(215,243,106,0.35)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-electricLime">yourbusiness.com</span>
              <span className="rounded-full bg-electricLime px-2.5 py-0.5 font-mono text-[9px] font-extrabold text-ink">
                #1 Target
              </span>
            </div>
            <p className="mt-2 font-display text-lg font-bold text-pureWhite">
              Modern Business — Fast Booking &amp; Clear Pricing
            </p>
            <p className="mt-1 text-xs leading-relaxed text-pureWhite/70">
              Clean mobile site, instant WhatsApp inquiries, and structured Google schema built in.
            </p>
          </motion.div>

          {/* Subtle blurred lower competitors */}
          <div className="mt-3 space-y-2.5 px-1 opacity-45" aria-hidden="true">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="h-2.5 w-1/2 rounded-full bg-white/20" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-white/10" />
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="h-2.5 w-2/5 rounded-full bg-white/15" />
              <div className="mt-2 h-2 w-2/3 rounded-full bg-white/10" />
            </div>
          </div>
        </div>

        {/* Right: Animated Multi-Point Area Chart + Radar Maps Pack */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#141712] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-pureWhite/50">
                  Organic Traffic Curve
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-pureWhite">
                  Steady search growth
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-electricLime/15 text-electricLime">
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <svg viewBox="0 0 280 104" className="mt-3 h-[104px] w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="seoAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D7F36A" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#D7F36A" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[22, 48, 74, 96].map((y) => (
                <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.08)" strokeDasharray="3 4" />
              ))}
              {/* Gradient area fill */}
              <motion.path
                d="M6 88 C 36 82, 54 68, 86 70 C 118 72, 134 46, 168 48 C 202 50, 224 22, 272 12 L 272 96 L 6 96 Z"
                fill="url(#seoAreaGrad)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.25 }}
              />
              {/* Animated main curve */}
              <motion.path
                d="M6 88 C 36 82, 54 68, 86 70 C 118 72, 134 46, 168 48 C 202 50, 224 22, 272 12"
                fill="none"
                stroke="#D7F36A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="340"
                initial={{ strokeDashoffset: 340 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
              {/* Data point nodes */}
              {[
                [86, 70],
                [168, 48],
                [272, 12],
              ].map(([cx, cy], i) => (
                <motion.circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={i === 2 ? 5 : 3.5}
                  fill="#D7F36A"
                  stroke="#141712"
                  strokeWidth="2"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.35, duration: 0.3 }}
                />
              ))}
            </svg>
          </div>

          {/* Animated Dark Maps Card */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141712] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-pureWhite">
                <MapPin className="h-4 w-4 text-electricLime" aria-hidden="true" />
                <span>Google Maps Local Pack</span>
              </div>
              <span className="font-mono text-[9.5px] uppercase text-electricLime">Active</span>
            </div>

            <div className="relative mt-3 h-16 overflow-hidden rounded-xl border border-white/10 bg-[#1A2117]">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(215,243,106,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,243,106,0.2) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />
              {/* Pulsing radar ring */}
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electricLime/50"
              />
              <span className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-electricLime text-ink shadow-[0_0_16px_rgba(215,243,106,0.9)]">
                <MapPin className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-lg border border-electricLime/35 bg-electricLime/12 px-3 py-1.5 text-[11px] font-bold text-electricLime">
              <span>1. Your Business</span>
              <span>Open Now</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const PILLARS = [
  {
    num: '01',
    badge: 'Maps & Local',
    title: 'Local SEO & Google Maps',
    description: 'Optimize your Google Business Profile so nearby customers find and call you first.',
  },
  {
    num: '02',
    badge: 'Keywords',
    title: 'On-Page SEO & Content',
    description: 'Clear titles, headings, and service pages aligned directly to what buyers search.',
  },
  {
    num: '03',
    badge: 'Speed',
    title: 'Technical SEO & Core Web Vitals',
    description: 'Clean indexing, XML sitemaps, schema markup, and fast mobile page performance.',
  },
  {
    num: '04',
    badge: 'Research',
    title: 'Competitor & Keyword Mapping',
    description: 'Spot high-intent searches competitors miss and structure pages to win them.',
  },
];

const FEATURES = [
  {
    icon: MapPin,
    title: 'Google Maps Visibility',
    description: 'Clean business details, categories, and local signals built for map pack discovery.',
  },
  {
    icon: Search,
    title: 'Buyer-Intent Traffic',
    description: 'Target searches from people ready to book, visit, or buy — not random clicks.',
  },
  {
    icon: FileText,
    title: 'Clear Monthly Updates',
    description: 'Simple plain-English reports showing indexed pages, clicks, and next steps.',
  },
  {
    icon: Link2,
    title: 'Clean White-Hat Work',
    description: 'Long-term ethical SEO foundations with zero risky shortcuts or spam links.',
  },
];

const STEPS = [
  { num: '01', title: 'Site Audit', description: 'Check indexing, speed, and quick wins.' },
  { num: '02', title: 'Keyword Plan', description: 'Map real buyer queries to key pages.' },
  { num: '03', title: 'On-Page Fixes', description: 'Headings, schema, metadata & speed.' },
  { num: '04', title: 'Maps Optimization', description: 'Google Business Profile & local signals.' },
  { num: '05', title: 'Ongoing Growth', description: 'Tracking, refinements, and clear reports.' },
];

const FAQS = [
  {
    q: 'How long does SEO take to show results?',
    a: 'Technical fixes and Google Maps improvements can start helping within weeks, while competitive keyword rankings typically compound over 3–6 months.',
  },
  {
    q: 'What is Local SEO and do I need it?',
    a: 'If customers visit your clinic, gym, shop, or restaurant locally, Local SEO puts you in front of people searching "near me" on Google and Maps.',
  },
  {
    q: 'Do you write the page copy for us?',
    a: 'Yes — we structure and write clean service page content tailored to your real business offerings for your approval before publishing.',
  },
  {
    q: 'What reports do I receive?',
    a: 'A concise monthly summary of Google Search Console clicks, indexing health, ranking trends, and next-month actions.',
  },
];

export function SeoGoogleGrowth() {
  return (
    <>
      <SeoHead
        title="Local SEO & Google Maps Ranking Services in Gujranwala, Pakistan | JUNXION"
        description="Rank your clinic, shop, or business on Google Search and Google Maps in Gujranwala & across Pakistan with technical SEO, local GBP optimization, and clean structure."
        canonicalPath="/services/seo-google-growth"
        jsonLd={[SCHEMA, ...buildServiceJsonLd({
          name: 'SEO & Google Growth',
          description: 'Local SEO, Google Maps visibility, on-page optimization, and technical speed foundations for businesses in Pakistan.',
          path: '/services/seo-google-growth',
          faqs: FAQS,
        })]}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="04 · Services · SEO & Google Growth"
          titleLine1="Rank on Google."
          titleItalic="Get found when they search."
          description="Put your clinic, shop, or business in front of buyers already searching on Google Search and Maps."
          primaryCtaLabel="Get an SEO audit"
          whatsappMessage="Hi JUNXION, I'd like an SEO audit for my website."
          bottomStage={<SeoHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="SEO Pillars"
          heading="Four pillars that drive search growth"
          items={PILLARS}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Foundation"
          heading="Built for Real Visibility"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="Process"
          heading="Our SEO Method"
          steps={STEPS}
        />

        <ServiceFaqSection heading="SEO FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Ready to grow your"
          italicWord="Google visibility?"
          subtext="Send your website link and city — we'll reply within 24 hours with a clear action plan."
          primaryLabel="Request SEO Audit"
          whatsappMessage="Hi JUNXION, I want to improve my Google rankings and Maps visibility."
        />
      </main>
    </>
  );
}
