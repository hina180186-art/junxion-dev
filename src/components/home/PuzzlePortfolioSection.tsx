import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ElasticLink } from '../ui/ElasticButton';
import { useReducedMotion } from '../MotionPrimitives';

interface PuzzleSlot {
  num: string;
  title: string;
  category: string;
  spanClass: string;
  previewSummary: string;
  ships: string;
  layout: 'wide' | 'split' | 'dashboard' | 'menu' | 'brand';
}

const PUZZLE_SLOTS: PuzzleSlot[] = [
  {
    num: '01',
    title: 'E-Commerce & Shopify Flagship',
    category: 'Online Store',
    spanClass: 'md:col-span-2 lg:col-span-7',
    previewSummary: 'Fast catalog architecture with mobile checkout & instant WhatsApp order updates.',
    ships: 'Custom UI · Mobile Speed · WhatsApp Routing',
    layout: 'wide',
  },
  {
    num: '02',
    title: 'Healthcare & WhatsApp Booking',
    category: 'Booking System',
    spanClass: 'md:col-span-1 lg:col-span-5',
    previewSummary: 'Doctor & service discovery built around one-tap slot selection and 24/7 confirmation.',
    ships: 'Custom UI · Slot Booking · WhatsApp Routing',
    layout: 'split',
  },
  {
    num: '03',
    title: 'Custom Web App & Dashboard',
    category: 'Web Application',
    spanClass: 'md:col-span-1 lg:col-span-4',
    previewSummary: 'Structured React interfaces turning daily workflows into clean visual control panels.',
    ships: 'Role Access · Clean APIs · Fast Tables',
    layout: 'dashboard',
  },
  {
    num: '04',
    title: 'Restaurant & Hospitality Brand',
    category: 'Hospitality',
    spanClass: 'md:col-span-1 lg:col-span-4',
    previewSummary: 'Appetite-first visual menu, branch locator, and direct table enquiry flows.',
    ships: 'Mobile Menu · Reservations · Local SEO',
    layout: 'menu',
  },
  {
    num: '05',
    title: 'Brand Identity & AI Ads',
    category: 'Brand & Growth',
    spanClass: 'md:col-span-2 lg:col-span-4',
    previewSummary: 'Logo systems, social launch kits, and scroll-stopping ad creative production.',
    ships: 'Logo Kit · Brand Guide · AI Product Visuals',
    layout: 'brand',
  },
];

function WireSilhouette({ layout }: { layout: PuzzleSlot['layout'] }) {
  if (layout === 'wide') {
    return (
      <div aria-hidden="true" className="grid grid-cols-12 gap-3 opacity-70">
        <div className="col-span-7 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="h-2.5 w-16 rounded-full bg-electricLime/40" />
          <div className="h-5 w-4/5 rounded bg-white/18" />
          <div className="h-2.5 w-3/5 rounded bg-white/10" />
          <div className="pt-2 flex gap-2">
            <span className="h-7 w-24 rounded-full bg-electricLime/35" />
            <span className="h-7 w-16 rounded-full border border-white/15 bg-white/[0.05]" />
          </div>
        </div>
        <div className="col-span-5 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.05]" />
          <div className="rounded-xl border border-electricLime/25 bg-electricLime/[0.07]" />
          <div className="col-span-2 h-12 rounded-xl border border-white/10 bg-white/[0.04]" />
        </div>
      </div>
    );
  }
  if (layout === 'split') {
    return (
      <div aria-hidden="true" className="grid grid-cols-12 gap-2.5 opacity-70">
        <div className="col-span-5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
          <div className="h-10 w-10 rounded-full bg-electricLime/20 border border-electricLime/35" />
          <div className="h-2.5 w-4/5 rounded bg-white/20" />
          <div className="h-2 w-3/5 rounded bg-white/10" />
        </div>
        <div className="col-span-7 rounded-2xl border border-white/10 bg-white/[0.04] p-3 space-y-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-7 rounded-lg bg-electricLime/25 border border-electricLime/40" />
            <div className="h-7 rounded-lg bg-white/[0.06] border border-white/10" />
            <div className="h-7 rounded-lg bg-white/[0.06] border border-white/10" />
            <div className="h-7 rounded-lg bg-white/[0.06] border border-white/10" />
          </div>
          <div className="h-6 rounded-full bg-white/12" />
        </div>
      </div>
    );
  }
  if (layout === 'dashboard') {
    return (
      <div aria-hidden="true" className="space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 opacity-70">
        <div className="flex gap-2">
          <div className="h-2.5 w-10 rounded-full bg-electricLime/40" />
          <div className="h-2.5 w-14 rounded-full bg-white/12" />
        </div>
        <div className="flex items-end gap-2 h-16 pt-2">
          <span className="w-full rounded-t bg-white/12 h-[38%]" />
          <span className="w-full rounded-t bg-white/16 h-[62%]" />
          <span className="w-full rounded-t bg-electricLime/45 h-[88%]" />
          <span className="w-full rounded-t bg-white/16 h-[55%]" />
          <span className="w-full rounded-t bg-electricLime/30 h-[72%]" />
        </div>
      </div>
    );
  }
  if (layout === 'menu') {
    return (
      <div aria-hidden="true" className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 opacity-70">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3 py-2">
            <div className="flex items-center gap-2.5">
              <span className={`h-6 w-6 rounded-lg ${i === 0 ? 'bg-electricLime/30' : 'bg-white/10'}`} />
              <span className="h-2.5 w-20 rounded-full bg-white/20" />
            </div>
            <span className="h-2.5 w-8 rounded-full bg-white/12" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="grid grid-cols-3 gap-2 opacity-70">
      <div className="col-span-2 h-24 rounded-2xl border border-electricLime/25 bg-gradient-to-br from-electricLime/20 via-white/[0.04] to-transparent p-3 flex flex-col justify-end">
        <span className="h-3 w-20 rounded bg-pureWhite/30" />
      </div>
      <div className="space-y-2">
        <div className="h-11 rounded-xl border border-white/10 bg-white/[0.08]" />
        <div className="h-11 rounded-xl border border-white/10 bg-electricLime/15" />
      </div>
    </div>
  );
}

export function PuzzlePortfolioSection() {
  const [activeSlot, setActiveSlot] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="puzzle-portfolio"
      aria-labelledby="portfolio-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-warmCanvas py-14 text-ink sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — Portfolio · Upcoming Launches
            </p>
            <h2
              id="portfolio-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Built to look unforgettable.
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-base">
              Real client case studies go live here as projects launch — zero fabricated screenshots or fake metrics.
            </p>
          </div>

          <ElasticLink
            to="/portfolio"
            tone="ink"
            size="md"
            className="w-fit shrink-0"
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </ElasticLink>
        </div>

        {/* 5-Card Interlocking Puzzle Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {PUZZLE_SLOTS.map((slot) => {
            const isOpen = activeSlot === slot.num;
            return (
              <motion.article
                key={slot.num}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] border bg-ink p-5 text-pureWhite shadow-[0_20px_50px_-20px_rgba(20,21,18,0.4)] transition-[border-color,box-shadow] duration-300 sm:min-h-[285px] sm:rounded-[28px] sm:p-6 ${
                  isOpen
                    ? 'border-electricLime/70 shadow-[0_0_36px_-10px_rgba(215,243,106,0.35)]'
                    : 'border-white/10 hover:border-electricLime/65 hover:shadow-[0_22px_50px_-18px_rgba(215,243,106,0.28)]'
                } ${slot.spanClass}`}
              >
                {/* Dedicated non-nesting tap toggle layer for mobile touch */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? 'Hide' : 'Preview'} upcoming ${slot.title} slot`}
                  onClick={() => setActiveSlot((prev) => (prev === slot.num ? null : slot.num))}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electricLime"
                />

                {/* Ambient subtle green edge wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-electricLime/[0.10] blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-50"
                />

                {/* Top row: number + Coming Soon pill */}
                <div className="pointer-events-none relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-pureWhite/60 tabular-nums">
                    {slot.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/40 bg-electricLime/12 px-3 py-1 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-electricLime">
                    <span>Coming Soon</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
                  </span>
                </div>

                {/* Abstract UI wire-silhouette */}
                <div className="pointer-events-none relative z-10 my-5">
                  <WireSilhouette layout={slot.layout} />
                </div>

                {/* Base Title */}
                <div className="pointer-events-none relative z-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-pureWhite/55">
                    {slot.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug tracking-tight text-pureWhite sm:text-xl">
                    {slot.title}
                  </h3>
                </div>

                {/* Sliding Frosted-Glass Hover / Tap Reveal Sheet */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between border-t border-electricLime/45 bg-ink/92 p-5 backdrop-blur-2xl transition-transform duration-300 ease-out sm:p-6 ${
                    isOpen
                      ? 'translate-y-0'
                      : 'translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0'
                  }`}
                >
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-electricLime">
                      {slot.ships}
                    </p>
                    <p className="text-sm leading-relaxed text-pureWhite/85">
                      {slot.previewSummary}
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-electricLime px-5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-pureWhite sm:text-sm"
                  >
                    <span>Start a Similar Build</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
