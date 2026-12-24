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
  heightClass: string;
  features: string[];
  accent: 'store' | 'calendar' | 'chart' | 'menu' | 'brand';
}

const PUZZLE_SLOTS: PuzzleSlot[] = [
  {
    num: '01',
    title: 'E-Commerce & Shopify Flagship',
    category: 'Online Store',
    spanClass: 'md:col-span-2 lg:col-span-7',
    heightClass: 'min-h-[205px] lg:min-h-[225px]',
    features: ['Custom UI', 'Mobile Speed', 'WhatsApp Routing'],
    accent: 'store',
  },
  {
    num: '02',
    title: 'Healthcare & WhatsApp Booking',
    category: 'Booking System',
    spanClass: 'md:col-span-1 lg:col-span-5',
    heightClass: 'min-h-[205px] lg:min-h-[225px]',
    features: ['Slot Booking', 'Mobile Speed', '24/7 Confirm'],
    accent: 'calendar',
  },
  {
    num: '03',
    title: 'Custom Web App & Dashboard',
    category: 'Web Application',
    spanClass: 'md:col-span-1 lg:col-span-4',
    heightClass: 'min-h-[180px] lg:min-h-[195px]',
    features: ['React UI', 'Role Access', 'Fast Tables'],
    accent: 'chart',
  },
  {
    num: '04',
    title: 'Restaurant & Hospitality Brand',
    category: 'Hospitality',
    spanClass: 'md:col-span-1 lg:col-span-4',
    heightClass: 'min-h-[180px] lg:min-h-[195px]',
    features: ['Mobile Menu', 'Reservations', 'Local SEO'],
    accent: 'menu',
  },
  {
    num: '05',
    title: 'Brand Identity & AI Ads',
    category: 'Brand & Growth',
    spanClass: 'md:col-span-2 lg:col-span-4',
    heightClass: 'min-h-[180px] lg:min-h-[195px]',
    features: ['Logo Kit', 'Social Pack', 'AI Visuals'],
    accent: 'brand',
  },
];

/** Right-edge miniature glass UI accents tucked cleanly inside each thin card */
function RightEdgeAccent({ accent }: { accent: PuzzleSlot['accent'] }) {
  if (accent === 'store') {
    return (
      <div aria-hidden="true" className="relative hidden w-[170px] shrink-0 sm:flex items-end gap-2 lg:w-[215px]">
        <div className="h-[104px] flex-1 rounded-xl border border-white/12 bg-white/[0.04] p-2 backdrop-blur-md">
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-electricLime/70" />
          </div>
          <div className="mt-2 h-8 rounded-lg bg-gradient-to-br from-electricLime/22 to-white/[0.04]" />
          <div className="mt-2 grid grid-cols-3 gap-1">
            <span className="h-5 rounded bg-white/[0.08]" />
            <span className="h-5 rounded bg-white/[0.08]" />
            <span className="h-5 rounded bg-electricLime/25" />
          </div>
        </div>
        <div className="h-[88px] w-[52px] shrink-0 rounded-xl border border-electricLime/35 bg-ink/90 p-1.5 shadow-lg">
          <div className="h-9 rounded-md bg-white/[0.08]" />
          <div className="mt-1.5 h-2 w-8 rounded-full bg-white/25" />
          <div className="mt-1.5 h-3.5 w-full rounded-full bg-electricLime/85" />
        </div>
      </div>
    );
  }
  if (accent === 'calendar') {
    return (
      <div aria-hidden="true" className="relative hidden w-[140px] shrink-0 sm:flex items-end gap-1.5">
        <div className="w-[54px] space-y-1.5 rounded-xl border border-white/12 bg-white/[0.04] p-2">
          <div className="h-2.5 w-full rounded bg-electricLime/35" />
          <div className="h-2.5 w-4/5 rounded bg-white/15" />
          <div className="h-2.5 w-full rounded bg-electricLime/25" />
        </div>
        <div className="flex-1 rounded-xl border border-white/15 bg-white/[0.05] p-2">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className={`h-3.5 rounded-sm ${
                  i === 4
                    ? 'bg-electricLime text-ink'
                    : 'bg-white/[0.1]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (accent === 'chart') {
    return (
      <div aria-hidden="true" className="hidden w-[96px] shrink-0 rounded-xl border border-white/12 bg-white/[0.04] p-2 sm:block">
        <svg viewBox="0 0 80 34" fill="none" className="h-8 w-full">
          <polyline
            points="2,28 18,22 34,26 50,12 64,16 78,4"
            stroke="#D7F36A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="mt-1.5 grid grid-cols-2 gap-1">
          <span className="h-5 rounded bg-electricLime/30" />
          <span className="h-5 rounded bg-white/12" />
        </div>
      </div>
    );
  }
  if (accent === 'menu') {
    return (
      <div aria-hidden="true" className="hidden w-[92px] shrink-0 space-y-1.5 sm:block">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-2 py-1.5">
            <span className={`h-3.5 w-3.5 shrink-0 rounded ${i === 0 ? 'bg-electricLime/65' : 'bg-white/18'}`} />
            <span className="h-1.5 flex-1 rounded-full bg-white/25" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="hidden w-[96px] shrink-0 grid-cols-3 gap-1.5 sm:grid">
      <div className="col-span-2 h-[74px] rounded-xl border border-electricLime/30 bg-gradient-to-br from-electricLime/25 via-white/[0.05] to-transparent" />
      <div className="space-y-1.5">
        <div className="h-[34px] rounded-lg border border-white/12 bg-white/[0.1]" />
        <div className="h-[34px] rounded-lg border border-electricLime/30 bg-electricLime/20" />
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

          <ElasticLink to="/portfolio" tone="ink" size="md" className="w-fit shrink-0">
            <span>View Full Portfolio</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </ElasticLink>
        </div>

        {/* 5 Thin Sleek Interlocking Pop-Out Puzzle Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {PUZZLE_SLOTS.map((slot) => {
            const isOpen = activeSlot === slot.num;
            return (
              <motion.article
                key={slot.num}
                whileHover={reducedMotion ? undefined : { y: -8, scale: 1.018 }}
                animate={
                  isOpen && !reducedMotion
                    ? { y: -8, scale: 1.018 }
                    : { y: 0, scale: 1 }
                }
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] border bg-ink p-5 text-pureWhite transition-[border-color,box-shadow] duration-300 lg:p-6 ${slot.heightClass} ${slot.spanClass} ${
                  isOpen
                    ? 'z-10 border-electricLime shadow-[0_22px_50px_-12px_rgba(20,21,18,0.45),0_0_28px_rgba(215,243,106,0.28)]'
                    : 'border-white/10 shadow-[0_14px_32px_-18px_rgba(20,21,18,0.4)] hover:z-10 hover:border-electricLime hover:shadow-[0_22px_50px_-12px_rgba(20,21,18,0.45),0_0_28px_rgba(215,243,106,0.25)]'
                }`}
              >
                {/* Dedicated non-nesting tap toggle layer */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? 'Hide' : 'Preview'} upcoming ${slot.title} slot`}
                  onClick={() => setActiveSlot((prev) => (prev === slot.num ? null : slot.num))}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electricLime"
                />

                {/* Soft radial green glass sheen on hover/open */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -left-10 -top-10 h-44 w-56 rounded-full bg-electricLime/20 blur-3xl transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-20 group-hover:opacity-100'
                  }`}
                />

                {/* Top row: number + Coming Soon pill */}
                <div className="pointer-events-none relative z-10 flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-xs font-bold tracking-[0.14em] tabular-nums transition-colors ${
                      isOpen ? 'text-electricLime' : 'text-pureWhite/60 group-hover:text-electricLime'
                    }`}
                  >
                    {slot.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/45 bg-electricLime/12 px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] text-electricLime">
                    <span>Coming Soon</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom row: Title + inline hover/tap pills on left, miniature UI accent on right */}
                <div className="relative z-20 mt-4 flex items-end justify-between gap-4">
                  <div className="pointer-events-none min-w-0 flex-1 space-y-2.5">
                    {/* Feature pills + CTA revealed inline inside thin card height (zero layout jump) */}
                    <div
                      className={`flex flex-wrap items-center gap-1.5 transition-all duration-200 ${
                        isOpen
                          ? 'pointer-events-auto translate-y-0 opacity-100'
                          : 'pointer-events-none translate-y-1.5 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100'
                      }`}
                    >
                      {slot.features.map((feat) => (
                        <span
                          key={feat}
                          className="rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-medium text-pureWhite/90 backdrop-blur-md"
                        >
                          {feat}
                        </span>
                      ))}
                      <Link
                        to="/contact"
                        className="inline-flex min-h-[30px] items-center gap-1 rounded-full bg-electricLime px-3 py-1 text-[11px] font-bold text-ink transition-colors hover:bg-pureWhite"
                      >
                        <span>Start Similar Build</span>
                        <ArrowRight className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                      </Link>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-pureWhite/55">
                        {slot.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold leading-snug tracking-tight text-pureWhite sm:text-lg">
                        {slot.title}
                      </h3>
                    </div>
                  </div>

                  <div className="pointer-events-none">
                    <RightEdgeAccent accent={slot.accent} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
