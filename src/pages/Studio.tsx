import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import {
  BentoGrid,
  BentoTile,
  MOTION_EASE,
  REVEAL_VIEWPORT,
  StickyStack,
  ZoomFrame,
  useReducedMotion,
} from '../lib/motion';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

const WHY_DIRECTLY_LED = [
  {
    num: '01',
    title: 'Faster decisions.',
    desc: 'Strategy, design, and engineering stay under one direction.',
  },
  {
    num: '02',
    title: 'Clearer feedback.',
    desc: 'Your notes go straight to the lead responsible for delivery.',
  },
  {
    num: '03',
    title: 'One accountable owner.',
    desc: 'Direct visibility across architecture, interface design, and launch.',
  },
] as const;

const WRITTEN_AGREEMENTS = [
  {
    num: '01',
    title: 'Written scope before work starts',
    desc: 'Pages, features, deliverables, and timeline confirmed in writing upfront.',
  },
  {
    num: '02',
    title: 'Progress shared at agreed checkpoints',
    desc: 'Live preview links shared at key stages so feedback happens early.',
  },
  {
    num: '03',
    title: 'Reply within 24 hours',
    desc: 'Clear answers on email or WhatsApp throughout your project.',
  },
  {
    num: '04',
    title: 'You own the code and accounts at handover',
    desc: 'Full source code, domains, and hosting accounts belong to you at launch.',
  },
] as const;

const STUDIO_GOOD_FIT = [
  'You want a website or system built around clear business goals.',
  'You value thoughtful design and clean engineering over shortcuts.',
  'You prefer working directly with the person leading the project.',
  'You can share timely feedback during project checkpoints.',
] as const;

const STUDIO_NOT_FIT = [
  'Lowest price is the only deciding factor.',
  'You want an off-the-shelf template with minor swaps.',
  'You require large multi-department committees per review.',
  'You need round-the-clock agency retainer staffing.',
] as const;

const STACK_PILLS = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Supabase',
  'WhatsApp Flows',
] as const;

const STUDIO_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Studio', item: 'https://junxion.dev/studio' },
  ],
};

export function Studio() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Studio | Direct Digital Craft — JUNXION Gujranwala"
        description="Meet JUNXION Digital Studio in Gujranwala. Direct accountability, written scopes before kickoff, 24-hour replies, and full code ownership at handover."
        jsonLd={STUDIO_BREADCRUMB_SCHEMA}
      />

      {/* 1. HERO (Warm Canvas, Immediate Opacity 1 H1 + ScrubText statement) */}
      <section className="relative bg-architectural-grid py-20 md:py-28 border-b border-borderNeutral">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70 font-medium">
              — Studio
            </p>

            <h1 className="font-display-hero mt-4 text-ink">
              A clear point of contact from the first call to{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                launch day.
              </span>
            </h1>

            <div className="mt-8 max-w-3xl">
              <p className="font-display text-xl sm:text-2xl leading-[1.45] font-medium text-ink tracking-tight opacity-100">
                JUNXION is a digital studio partnering with business owners to design and engineer
                websites, online stores, web apps, brand systems, and WhatsApp automation with
                direct accountability from kickoff to launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIRECT EXECUTION (#141512 Ink Sheet + Conduit Hairline + StickyStack) */}
      <section className="rounded-t-[28px] md:rounded-t-[32px] bg-ink text-pureWhite py-16 md:py-24 relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[360px] rounded-full bg-electricLime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                  — Why directly led
                </p>
                <h2 className="font-section-h2 mt-3 text-pureWhite">
                  Direct execution, clear ownership.
                </h2>
                <p className="mt-4 text-base text-warmCanvas/80 leading-relaxed">
                  One clear point of contact oversees strategy, interface design, and production
                  engineering from start to launch.
                </p>
              </div>

              <div className="max-w-[380px]">
                <HairlineFigure
                  kind="conduit"
                  borderless
                  ariaLabel="Direct execution flow from discovery through launch"
                />
              </div>

              {/* Engineering & Craft Standards Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {[
                  'Custom React & TypeScript',
                  'Mobile-First Responsive QA',
                  'Direct 24h Communication',
                  '100% Client-Owned Code & Accounts',
                ].map((standard) => (
                  <div
                    key={standard}
                    className="flex items-center gap-2 rounded-[14px] border border-warmCanvas/15 bg-softGraphite/70 px-3.5 py-2.5 text-xs font-medium text-pureWhite"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-electricLime" aria-hidden="true" />
                    <span>{standard}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <StickyStack
                items={WHY_DIRECTLY_LED.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-[24px] md:rounded-[28px] border border-warmCanvas/15 bg-softGraphite p-7 sm:p-8 shadow-floating"
                  >
                    <span className="font-mono text-xs font-bold uppercase tracking-technical text-electricLime tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-pureWhite mt-3">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-base text-warmCanvas/85 leading-relaxed max-w-[54ch]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. WRITTEN AGREEMENTS (Merged Single Authoritative Section — Pure White Overlapping Sheet) */}
      <section className="rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite py-16 md:py-24 border-b border-borderNeutral">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 md:mb-12">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — Working agreements
            </p>
            <h2 className="font-section-h2 mt-3 text-ink">
              What you can hold us to in writing.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
            {WRITTEN_AGREEMENTS.map((item) => (
              <div
                key={item.num}
                className="border-t border-borderNeutral py-6 flex items-start gap-4"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-ink/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-borderNeutral pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold shrink-0">
              What we do not do
            </span>
            <p className="text-sm text-ink/75">
              No off-the-shelf template swaps · No surprise charges · No agency-held client logins ·
              No ad account management
            </p>
          </div>
        </div>
      </section>

      {/* 4. DIRECTOR PORTRAIT & TOOLKIT (Warm Canvas Sheet + ZoomFrame) */}
      <section className="bg-warmCanvas py-16 md:py-24 border-b border-borderNeutral">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-[400px] lg:mx-0">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[32px] bg-electricLime/20 blur-2xl"
                />
                <ZoomFrame className="relative rounded-[24px] md:rounded-[28px] border border-ink bg-ink shadow-floating">
                  <picture>
                    <source
                      type="image/avif"
                      srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                      sizes="(max-width: 1023px) 90vw, 400px"
                    />
                    <source
                      type="image/webp"
                      srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                      sizes="(max-width: 1023px) 90vw, 400px"
                    />
                    <img
                      src="/images/director-mohid-960.webp"
                      alt="Mr. Mohid, Creative and Technical Director at JUNXION Digital Studio"
                      width={960}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </picture>
                  <div className="flex items-center justify-between gap-3 border-t border-warmCanvas/15 bg-ink px-6 pt-4 pb-5">
                    <div>
                      <p className="font-display text-base font-bold text-pureWhite leading-snug">
                        {SITE_CONFIG.directorName}
                      </p>
                      <p className="text-xs text-warmCanvas/80 mt-0.5 leading-snug">
                        Creative &amp; Technical Director
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-electricLime"
                    />
                  </div>
                </ZoomFrame>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                  — Direction &amp; toolkit
                </p>
                <h2 className="font-section-h2 mt-3 text-ink">
                  Built cleanly from architecture to launch.
                </h2>
                <p className="mt-4 text-base text-ink/75 leading-relaxed max-w-[60ch]">
                  Every project combines structured UX planning, modern custom frontend code, and
                  direct communication across Gujranwala and international time zones.
                </p>
              </div>

              <div className="pt-2">
                <p className="font-mono text-xs uppercase tracking-technical text-ink/70 mb-3">
                  Core toolkit
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {STACK_PILLS.map((tool, idx) => (
                    <motion.li
                      key={tool}
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{
                        duration: reducedMotion ? 0 : 0.4,
                        delay: reducedMotion ? 0 : idx * 0.045,
                        ease: MOTION_EASE,
                      }}
                      className="rounded-full border border-borderNeutral bg-pureWhite px-4 py-2 font-display text-sm font-semibold text-ink"
                    >
                      {tool}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDIO FIT (Pure White Sheet) */}
      <section className="rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 md:mb-12">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — Studio fit
            </p>
            <h2 className="font-section-h2 mt-3 text-ink">
              Clear fit means better work.
            </h2>
          </div>

          <BentoGrid className="grid-cols-1 lg:grid-cols-2">
            <BentoTile index={0} surface="paper" className="h-full space-y-5">
              <span className="inline-block font-mono text-xs uppercase tracking-technical text-ink font-semibold px-3 py-1 rounded-full border border-ink bg-electricLime">
                Ideal partnership
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                A good fit if…
              </h3>
              <ul className="space-y-3.5 pt-3 border-t border-borderNeutral">
                {STUDIO_GOOD_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                      <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </BentoTile>

            <BentoTile index={1} surface="paper" className="h-full space-y-5">
              <span className="inline-block font-mono text-xs uppercase tracking-technical text-ink/70 font-medium px-3 py-1 rounded-full bg-warmCanvas border border-borderNeutral">
                Not the right match
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                Probably not a fit if…
              </h3>
              <ul className="space-y-3.5 pt-3 border-t border-borderNeutral">
                {STUDIO_NOT_FIT.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-ink/75"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-borderNeutral bg-warmCanvas text-ink">
                      <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </BentoTile>
          </BentoGrid>
        </div>
      </section>

      {/* 6. FULL-WIDTH CLOSING DARK CTA BAND */}
      <section className="rounded-t-[28px] md:rounded-t-[32px] bg-ink text-pureWhite py-16 md:py-24 relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[600px] -translate-x-1/2 rounded-full bg-electricLime/[0.06] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                — Next step
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-pureWhite">
                Ready to start your{' '}
                <span className="font-serif italic font-normal text-electricLime">project?</span>
              </h2>
              <p className="mt-4 text-base text-warmCanvas/80 max-w-[54ch]">
                Share what you need built for honest feedback and tailored next steps.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-0 shrink-0">
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_start_project', { location: 'studio_cta' })}
                className="btn-shine-sweep group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <span>Start a Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={SITE_CONFIG.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'studio_cta' })}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-warmCanvas/25 bg-softGraphite px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
