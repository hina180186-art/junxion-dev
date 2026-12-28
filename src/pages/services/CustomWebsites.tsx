import { motion } from 'framer-motion';
import { BatteryCharging, Code2, Gauge, Layers, ShieldCheck, Signal, Wifi } from 'lucide-react';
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
      name: 'Custom-Coded Websites',
      item: 'https://junxion.dev/services/custom-websites',
    },
  ],
};

function CustomHeroStage() {
  return (
    <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center gap-8 py-4 lg:flex-row lg:items-center lg:gap-10">
      {/* Ambient studio halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electricLime/[0.14] blur-[120px]"
      />

      {/* 3D Perspective Flagship Browser */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: 'perspective(1300px) rotateY(8deg) rotateX(2deg)' }}
        className="relative z-10 w-full flex-1 rounded-[28px] border border-white/15 bg-gradient-to-br from-[#161913] to-[#0B0C09] p-4 shadow-[0_40px_96px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)] sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>
          <span className="font-mono text-[10px] text-pureWhite/45">yourbusiness.com</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/50 bg-electricLime/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-electricLime">
            <Gauge className="h-3 w-3" aria-hidden="true" />
            Fast Build
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-[#1E251B] via-[#131611] to-[#0B0C09] p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
                React + TypeScript
              </span>
              <p className="mt-2 font-display text-2xl font-bold leading-tight text-pureWhite sm:text-4xl">
                Modern websites.
                <br />
                Built for speed.
              </p>
              <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-pureWhite/68 sm:text-sm">
                Clean custom code with instant mobile response and direct WhatsApp booking.
              </p>
            </div>
            {/* Animated circular performance gauge */}
            <div className="relative hidden h-20 w-20 shrink-0 items-center justify-center sm:flex">
              <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" aria-hidden="true">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
                <motion.circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#D7F36A"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="214"
                  initial={{ strokeDashoffset: 214 }}
                  whileInView={{ strokeDashoffset: 6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                />
              </svg>
              <span className="absolute font-mono text-xs font-bold text-electricLime">98+</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-electricLime px-4 py-2 text-xs font-bold text-ink">
              Book Now →
            </span>
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs text-pureWhite/80">
              View Services
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-[11px]">
          {[
            { label: 'Codebase', val: '100% Owned' },
            { label: 'Plugins', val: 'Zero Bloat' },
            { label: 'Mobile UX', val: 'First Priority' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase text-pureWhite/45">{item.label}</p>
              <p className="mt-0.5 font-semibold text-pureWhite">{item.val}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* REAL TALL 3D TITANIUM SMARTPHONE (~19.5:9 realistic proportion) */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        style={{ transform: 'perspective(1200px) rotateY(-10deg) rotate(2deg)' }}
        className="relative z-20 h-[476px] w-[230px] shrink-0 rounded-[42px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-600 p-[2px] shadow-[18px_32px_68px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.35)]"
      >
        {/* Physical side buttons */}
        <span aria-hidden="true" className="absolute -left-[3px] top-[90px] h-5 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[128px] h-10 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[178px] h-10 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -right-[3px] top-[148px] h-14 w-[3px] rounded-r bg-zinc-500" />

        <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[40px] border-[4px] border-[#050505] bg-[#0D0F0C] p-3 text-pureWhite">
          <div>
            <div className="flex items-center justify-between px-2 pt-0.5 text-[9px] font-semibold text-pureWhite/85">
              <span>9:41</span>
              <span className="h-3.5 w-14 rounded-full bg-black" />
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Signal className="h-2.5 w-2.5" />
                <Wifi className="h-2.5 w-2.5" />
                <BatteryCharging className="h-3 w-3 text-electricLime" />
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-electricLime/35 bg-gradient-to-br from-[#21281B] to-[#11140E] p-3.5">
              <span className="font-mono text-[8px] uppercase tracking-wider text-electricLime">
                Mobile First
              </span>
              <p className="mt-1.5 font-display text-base font-bold leading-tight">
                Fast on every phone.
              </p>
              <p className="mt-1 text-[10px] text-pureWhite/65">
                Clear navigation &amp; instant action.
              </p>
            </div>

            <div className="mt-3 space-y-2 text-[10px]">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className="text-pureWhite/65">WhatsApp Reply</span>
                <span className="font-mono font-bold text-[#6BF09A]">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className="text-pureWhite/65">Page Structure</span>
                <span className="font-mono font-bold text-electricLime">SEO Ready</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                <span className="text-pureWhite/65">Booking Slot</span>
                <span className="font-mono font-bold text-pureWhite">Tue 4:30 PM</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="rounded-full bg-electricLime py-2.5 text-center text-[11px] font-extrabold text-ink">
              Book on WhatsApp →
            </div>
            <div className="mx-auto h-1 w-20 rounded-full bg-white/30" aria-hidden="true" />
          </div>
        </div>
      </motion.div>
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
        title="Custom-Coded React Websites in Gujranwala, Pakistan | JUNXION"
        description="Ultra-fast custom React & TypeScript websites built from scratch for clinics, local businesses, and brands in Pakistan. Zero templates, 100% code ownership."
        canonicalPath="/services/custom-websites"
        jsonLd={[SCHEMA, ...buildServiceJsonLd({
          name: 'Custom-Coded Websites',
          description: 'Ultra-fast custom React & TypeScript websites built from scratch for clinics, local businesses, and modern brands in Pakistan.',
          path: '/services/custom-websites',
          faqs: FAQS,
        })]}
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
