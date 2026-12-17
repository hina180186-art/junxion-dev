import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { Reveal, useIsDesktop } from '../MotionPrimitives';

interface ComparisonPair {
  num: string;
  otherOption: string;
  junxionTitle: string;
  proofNote: string;
}

const MERGED_STANDARDS = [
  {
    label: 'Custom-Built',
    detail: '100% hand-engineered UI and clean React code—zero rigid templates.',
  },
  {
    label: '24h Response',
    detail: 'Every new project enquiry gets a personal reply within 24 hours.',
  },
  {
    label: 'Fixed Scope',
    detail: 'Written deliverables, timeline, and custom quote agreed before starting.',
  },
];

const PAIRED_COMPARISON: ComparisonPair[] = [
  {
    num: '01',
    otherOption: 'Slow replies or disappearing devs',
    junxionTitle: 'Direct WhatsApp & Call Access',
    proofNote: 'A clear point of contact on WhatsApp and calls, from kickoff to launch.',
  },
  {
    num: '02',
    otherOption: 'Copied, slow WordPress templates',
    junxionTitle: 'Custom-Built, Fast Code',
    proofNote: 'Purpose-built design and modern frontend engineered for speed and trust.',
  },
  {
    num: '03',
    otherOption: 'Surprise charges & changing prices',
    junxionTitle: 'Written Fixed Quote First',
    proofNote: 'Every page, feature, and price is locked in writing before we start.',
  },
  {
    num: '04',
    otherOption: 'Passed off to junior contractors',
    junxionTitle: 'Single-Point Executive Ownership',
    proofNote: 'One senior lead oversees strategy, design, code, and final QA.',
  },
  {
    num: '05',
    otherOption: 'Agency keeps your files & logins',
    junxionTitle: 'You Own 100% of Everything',
    proofNote: 'Full source code, design files, domain, and hosting accounts handed over.',
  },
];

export function ComparisonSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isDesktop = useIsDesktop();

  return (
    <section
      aria-labelledby="comparison-heading"
      className="relative overflow-x-clip border-b border-borderNeutral bg-pureWhite py-14 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header + Equal-Height Standards Stack (5 Cols) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2.5">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                  Why JUNXION
                </span>
              </div>
              <h2
                id="comparison-heading"
                className="font-section-h2 mt-3 font-bold text-ink"
              >
                What you actually get with us.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-softGraphite sm:text-base">
                Hover or tap any row to compare common agency friction against our fixed studio
                standards.
              </p>
            </Reveal>

            {/* Merged 3 Standards Cards (Consistent Equal Height & Compact Stack) */}
            <div className="mt-7 grid grid-cols-1 gap-3 auto-rows-fr">
              {MERGED_STANDARDS.map((std, idx) => (
                <Reveal key={std.label} delay={idx * 0.04} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-card border border-borderNeutral bg-warmCanvas/70 p-4 transition-colors hover:border-ink/40 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-ink sm:text-lg">
                        {std.label}
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-softGraphite">
                      {std.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to="/studio"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>See Studio Standards</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Interactive Paired Comparison Rows (Full Contrast >= 4.5:1 on All Rows) */}
          <div className="lg:col-span-7">
            <div className="hidden grid-cols-12 items-center gap-4 pb-3 md:grid">
              <div className="col-span-5 pl-3">
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                  Typical Option
                </span>
              </div>
              <div className="col-span-1" aria-hidden="true" />
              <div className="col-span-6 pl-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-technical text-ink">
                  <span className="h-2 w-2 rounded-full border border-ink bg-electricLime" />
                  With JUNXION
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {PAIRED_COMPARISON.map((row, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={row.num}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => {
                      if (isDesktop) setActiveIndex(idx);
                    }}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`grid w-full grid-cols-1 items-stretch gap-3 rounded-card border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink md:grid-cols-12 md:items-center md:gap-3 md:p-5 ${
                      isActive
                        ? 'border-ink bg-warmCanvas shadow-card'
                        : 'border-borderNeutral bg-warmCanvas/50 hover:border-ink/40'
                    }`}
                  >
                    {/* Left Side (Full Contrast Text Always) */}
                    <div className="flex items-start gap-2.5 md:col-span-5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-borderNeutral bg-pureWhite text-ink"
                      >
                        <X className="h-3 w-3" strokeWidth={2.2} />
                      </span>
                      <span className="text-[15px] font-medium leading-snug text-ink sm:text-base">
                        {row.otherOption}
                      </span>
                    </div>

                    {/* Arrow */}
                    <div className="hidden justify-center md:col-span-1 md:flex" aria-hidden="true">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? 'border-ink bg-electricLime text-ink'
                            : 'border-borderNeutral bg-pureWhite text-ink'
                        }`}
                      >
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                    </div>

                    {/* Right Side (Active Highlight with Ink Bg + Lime Check vs Full-Contrast Clean Row) */}
                    <div
                      className={`rounded-control px-4 py-3 transition-colors md:col-span-6 ${
                        isActive
                          ? 'border border-ink bg-ink text-pureWhite'
                          : 'border border-borderNeutral bg-pureWhite text-ink'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isActive
                              ? 'bg-electricLime text-ink'
                              : 'border border-ink bg-warmCanvas text-ink'
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-base font-bold tracking-tight">
                            {row.junxionTitle}
                          </p>
                          {isActive && (
                            <p className="mt-1 text-sm leading-relaxed text-pureWhite/85">
                              {row.proofNote}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
