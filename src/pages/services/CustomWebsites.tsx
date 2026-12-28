import { Code2, Gauge, Layers, ShieldCheck } from 'lucide-react';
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
      name: 'Custom-Coded Websites',
      item: 'https://junxion.dev/services/custom-websites',
    },
  ],
};

function CustomHeroStage() {
  return (
    <div className="relative mx-auto max-w-5xl rounded-[28px] border border-white/15 bg-[#0D0F0B] p-4 shadow-[0_36px_90px_rgba(0,0,0,0.85)] sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <span className="font-mono text-[10px] text-pureWhite/45">example-build.app</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/50 bg-electricLime/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-electricLime">
          <Gauge className="h-3 w-3" aria-hidden="true" />
          100/100 Target
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#1C241C] to-[#10130F] p-5 md:col-span-8 sm:p-7">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            Example Preview · React + TypeScript
          </span>
          <p className="mt-2 font-display text-2xl font-bold leading-tight text-pureWhite sm:text-4xl">
            Modern care.
            <br />
            Built for speed.
          </p>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-pureWhite/68 sm:text-sm">
            Zero page-builder bloat, crisp mobile UX, and direct WhatsApp slot booking wired right
            into your site.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-electricLime px-4 py-2 text-xs font-bold text-ink">
              Book Appointment
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs text-pureWhite/80">
              See Features
            </span>
          </div>
        </div>

        {/* Mini tall phone preview */}
        <div className="mx-auto w-[184px] rounded-[30px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_24px_48px_rgba(0,0,0,0.75)] md:col-span-4">
          <div className="rounded-[28px] border-[3px] border-black bg-[#0D0E0B] p-3 text-pureWhite">
            <div className="mx-auto h-3 w-12 rounded-full bg-black" />
            <div className="mt-3 rounded-xl border border-electricLime/35 bg-electricLime/[0.09] p-3">
              <p className="font-mono text-[8px] text-electricLime">WHATSAPP FLOW</p>
              <p className="mt-1 text-xs font-bold">Instant reply ready</p>
              <p className="mt-1 text-[10px] text-pureWhite/65">Tue · 4:30 PM confirmed</p>
            </div>
            <div className="mt-2.5 space-y-1.5 text-[10px]">
              <div className="flex justify-between rounded-lg bg-white/[0.05] px-2.5 py-1.5">
                <span className="text-pureWhite/60">LCP Target</span>
                <span className="font-mono font-bold text-electricLime">&lt; 1.2s</span>
              </div>
              <div className="flex justify-between rounded-lg bg-white/[0.05] px-2.5 py-1.5">
                <span className="text-pureWhite/60">Ownership</span>
                <span className="font-mono font-bold text-pureWhite">100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SUB_NICHES = [
  {
    num: '01',
    badge: 'Conversion',
    title: 'High-Converting Landing Pages',
    description:
      'Single-goal campaign pages engineered for Meta & Google ads with crisp copy hierarchy and fast load.',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0D0E0B] p-3.5 text-xs">
        <div className="flex items-center justify-between text-pureWhite/55">
          <span>Campaign Page</span>
          <span className="font-mono text-[10px] text-electricLime">Fast Load</span>
        </div>
        <div className="mt-2.5 h-10 rounded-lg bg-gradient-to-r from-electricLime/25 via-white/[0.06] to-transparent p-2.5 font-display text-sm font-bold text-pureWhite">
          Single clear offer →
        </div>
      </div>
    ),
  },
  {
    num: '02',
    badge: 'Healthcare',
    title: 'Clinic & Local Booking Sites',
    description:
      'Clear services, doctor profiles, Google Maps directions, and direct WhatsApp appointment booking.',
    visual: (
      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0D0E0B] p-3.5 font-mono text-[10px]">
        <span className="rounded-lg border border-white/10 py-2 text-center text-pureWhite/65">11 AM</span>
        <span className="rounded-lg bg-electricLime py-2 text-center font-bold text-ink">4:30 PM</span>
        <span className="rounded-lg border border-white/10 py-2 text-center text-pureWhite/65">7 PM</span>
      </div>
    ),
  },
  {
    num: '03',
    badge: 'Corporate',
    title: 'Business & Agency Websites',
    description:
      'Multi-page custom websites with sharp positioning, structured SEO, and effortless lead capture.',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0D0E0B] p-3.5">
        <div className="flex gap-2">
          <span className="h-2.5 w-16 rounded-full bg-electricLime/65" />
          <span className="h-2.5 w-12 rounded-full bg-white/15" />
          <span className="h-2.5 w-10 rounded-full bg-white/15" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="h-8 rounded-lg bg-white/[0.06]" />
          <div className="h-8 rounded-lg bg-white/[0.06]" />
          <div className="h-8 rounded-lg bg-electricLime/20" />
        </div>
      </div>
    ),
  },
  {
    num: '04',
    badge: 'Software',
    title: 'Custom Web Applications',
    description:
      'Dashboards, portals, API integrations, and tailored workflows built cleanly with React & TypeScript.',
    visual: (
      <div className="rounded-xl border border-white/10 bg-[#0D0E0B] p-3.5">
        <div className="flex items-end gap-1.5 h-10">
          {[35, 52, 46, 70, 62, 88].map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-md ${i === 5 ? 'bg-electricLime' : 'bg-white/15'}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    ),
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: '100% Code Ownership',
    description: 'No monthly builder lock-in. Full repository, assets, and hosting handed directly to you.',
  },
  {
    icon: Gauge,
    title: 'Sub-Second Speed Focus',
    description: 'Clean bundles, modern image formats, and performance engineering targeting Core Web Vitals.',
  },
  {
    icon: Layers,
    title: 'Infinite Customization',
    description: 'Bespoke UI, interactive animations, and workflows crafted exactly for how your business sells.',
  },
  {
    icon: Code2,
    title: 'Zero Plugin Bloat',
    description: 'No fragile third-party page builders or vulnerable plugins breaking on updates.',
  },
];

const STEPS = [
  { num: '01', title: 'UI Design & Prototype', description: 'Mobile and desktop layouts mapped for clarity and action.' },
  { num: '02', title: 'Clean React Code', description: 'Built with React, TypeScript, and Tailwind from scratch.' },
  { num: '03', title: 'WhatsApp & API Flows', description: 'Direct booking, contact validation, and lead routing.' },
  { num: '04', title: 'SEO & Speed Checks', description: 'Schema markup, meta tags, and cross-device QA.' },
  { num: '05', title: 'Launch & Handover', description: 'Domain connected and 100% source code handed over.' },
];

const FAQS = [
  {
    q: 'Why is custom code better than WordPress?',
    a: 'Custom code delivers faster load speeds, stronger security (no plugin vulnerabilities), and total design freedom. If you need frequent self-editing for blogs, WordPress may be the better fit — we advise honestly.',
  },
  {
    q: 'Do I pay any monthly platform fees?',
    a: 'No platform license fees. Static sites can run on free or very low-cost modern hosts like Cloudflare, so you only pay for your domain and optional add-ons.',
  },
  {
    q: 'How do customers contact me?',
    a: 'We wire validated quote forms plus direct WhatsApp buttons across key sections so inquiries reach your phone immediately.',
  },
  {
    q: 'Can I edit the content later?',
    a: 'Yes — small updates can be handled directly through us or we can connect a lightweight headless CMS if your team publishes frequently.',
  },
];

export function CustomWebsites() {
  return (
    <>
      <SeoHead
        title="Custom-Coded Websites | JUNXION Digital Studio"
        description="Ultra-fast custom React & TypeScript websites built from scratch for clinics, local businesses, and modern brands. Zero templates, 100% code ownership."
        canonicalPath="/services/custom-websites"
        jsonLd={SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="01 · Services · Custom-Coded Websites"
          titleLine1="Fastest code."
          titleItalic="Built from scratch."
          titleLine3="No templates."
          description="Tailored React and TypeScript websites engineered for speed, Google visibility, and direct WhatsApp conversions — owned 100% by you."
          primaryCtaLabel="Get a custom quote"
          whatsappMessage="Hi JUNXION, I'm interested in a custom-coded website."
          bottomStage={<CustomHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="Sub-Niches"
          heading="Built for what your business needs"
          subtext="Every build is crafted around real customer journeys on mobile first."
          items={SUB_NICHES}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Advantages"
          heading="Why Custom Code Wins"
          features={FEATURES}
          columns={2}
        />

        <ServiceTimelineSection
          eyebrow="Process"
          heading="What's Included"
          steps={STEPS}
        />

        <ServiceFaqSection
          heading="Custom Code FAQ"
          items={FAQS}
        />

        <ServiceLimeCtaBand
          heading="Ready to build your"
          italicWord="custom website?"
          subtext="Share your goals in 30 seconds and get a clear fixed price & timeline within 24 hours."
          primaryLabel="Get a custom quote"
          whatsappMessage="Hi JUNXION, I want a fixed quote for a custom-coded website."
        />
      </main>
    </>
  );
}
