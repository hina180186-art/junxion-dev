import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import { trackEvent } from '../lib/analytics';
import { isWorkVisible } from '../data/work';

const WHY_DIRECTLY_LED = [
  {
    num: '01',
    title: 'Faster decisions.',
    desc: 'No relay between sales, project manager and developer.',
  },
  {
    num: '02',
    title: 'Clearer feedback.',
    desc: 'Your notes go straight to the lead on your project.',
  },
  {
    num: '03',
    title: 'One accountable owner.',
    desc: 'Direct visibility across architecture, interface design, and launch.',
  },
];

const HOW_WE_WORK = [
  {
    num: '01',
    text: 'Direct communication from kickoff to launch',
  },
  {
    num: '02',
    text: 'Written scope before work starts',
  },
  {
    num: '03',
    text: 'Live progress shared at agreed checkpoints',
  },
  {
    num: '04',
    text: 'Clean handover of agreed deliverables',
  },
];

const STUDIO_GOOD_FIT = [
  'You want a website or system built around clear business goals.',
  'You value thoughtful design and clean engineering over shortcuts.',
  'You prefer working directly with the person leading the project.',
  'You can share timely feedback during project checkpoints.',
];

const STUDIO_NOT_FIT = [
  'Price is your only selection criteria.',
  'You want an off-the-shelf template with minor swaps.',
  'You require large multi-department committees per review.',
  'You need round-the-clock agency retainer staffing.',
];

const STACK_PILLS = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'WhatsApp Flows'];

const WORKING_AGREEMENTS = [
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
    title: 'A reply within 24 hours',
    desc: 'Clear answers on email or WhatsApp throughout your project.',
  },
  {
    num: '04',
    title: 'You own the code and accounts at handover',
    desc: 'Full source code, domains, and hosting logins belong to you at launch.',
  },
] as const;

export function Studio() {
  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Studio — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (Warm Canvas) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                  STUDIO
                </span>
              </div>

              <SplitHeadline as="h1" immediate className="font-display-hero text-ink mb-6">
                A clear point of contact from{' '}
                <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                  the first call to launch day.
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-softGraphite max-w-2xl">
                JUNXION is a digital studio. We partner with business owners to design and engineer
                websites, web apps, and WhatsApp automation with direct accountability from the
                first conversation to launch.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* WHY DIRECTLY LED (Dark Ink Band + Conduit Hairline Figure) */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-ink text-pureWhite border-b border-softGraphite">
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
                  WHY DIRECTLY LED
                </span>
              </div>
              <SplitHeadline as="h2" className="font-section-h2 text-pureWhite">
                Direct execution,{' '}
                <span className="font-serif italic font-normal text-electricLime lg:whitespace-nowrap">
                  zero handoffs.
                </span>
              </SplitHeadline>
              <p className="mt-4 text-sm sm:text-base text-mutedStone leading-relaxed max-w-xl">
                One clear point of contact leads your strategy, design, and engineering from kickoff
                to launch, so every decision is owned without agency relay layers.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-card-lg border border-pureWhite/15 bg-softGraphite/40 p-4">
                <HairlineFigure
                  kind="conduit"
                  restLabel="stage 01"
                  ariaLabel="Four sequential project checkpoints aligned on one direct conduit"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_DIRECTLY_LED.map((item, idx) => (
              <FadeUp key={item.num} delay={idx * 0.05}>
                <div className="h-full rounded-card bg-softGraphite/60 border border-pureWhite/15 p-6 sm:p-8 space-y-4">
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime block tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-display text-xl font-bold text-pureWhite">{item.title}</h3>
                  <p className="text-sm sm:text-base text-pureWhite/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK (4-CARD STRIP ON Pure White) */}
      <section className="py-16 md:py-24 bg-pureWhite border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                HOW WE WORK
              </span>
            </div>
            <SplitHeadline as="h2" className="font-section-h2 text-ink">
              Clear expectations from{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                day one.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_WE_WORK.map((step, idx) => (
              <FadeUp key={step.num} delay={idx * 0.04}>
                <div className="h-full rounded-card bg-warmCanvas/60 border border-borderNeutral p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-semibold tabular-nums">
                    {step.num}
                  </span>
                  <p className="font-display text-base sm:text-lg font-bold text-ink leading-snug">
                    {step.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* UNIFIED DIRECTOR ARCH PORTRAIT BLOCK (Warm Canvas) */}
      <section className="py-16 md:py-24 bg-warmCanvas border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-card-lg bg-pureWhite border border-borderNeutral p-6 sm:p-10 lg:p-12 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[360px] lg:mx-0">
                  <div className="relative overflow-hidden rounded-t-full rounded-b-card-lg border border-ink bg-ink p-2.5 shadow-floating">
                    <div className="relative overflow-hidden rounded-t-full rounded-b-card">
                      <picture>
                        <source
                          type="image/avif"
                          srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                          sizes="(max-width: 1023px) 90vw, 360px"
                        />
                        <source
                          type="image/webp"
                          srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                          sizes="(max-width: 1023px) 90vw, 360px"
                        />
                        <img
                          src="/images/director-mohid-960.webp"
                          alt="Mr. Mohid, Creative and Technical Director of JUNXION Digital Studio"
                          loading="lazy"
                          width={960}
                          height={1200}
                          className="w-full aspect-[3/4] object-cover object-top"
                        />
                      </picture>
                    </div>
                    <div className="mt-2 flex items-center justify-between border-t border-softGraphite bg-ink px-4 py-3 text-pureWhite">
                      <div className="text-xs sm:text-sm font-semibold">
                        Mr. Mohid <span className="text-electricLime">·</span>{' '}
                        <span className="font-normal text-pureWhite/80">
                          Creative &amp; Technical Director
                        </span>
                      </div>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-electricLime"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium block mb-3">
                    STUDIO DIRECTION
                  </span>
                  <h2 className="font-section-h2 text-ink">Mr. Mohid</h2>
                </div>

                <div className="space-y-4 font-body-fluid text-ink pt-4 border-t border-borderNeutral">
                  <p>
                    We design and engineer custom websites, web applications, and automated WhatsApp
                    workflows focused on turning attention into qualified business enquiries.
                  </p>
                  <p className="text-softGraphite">
                    No bloated templates, no relay layers—just thoughtful product direction paired
                    with clean code and direct collaboration.
                  </p>
                </div>

                <div>
                  <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block mb-3">
                    CORE TOOLKIT
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {STACK_PILLS.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-borderNeutral bg-warmCanvas px-3.5 py-1.5 font-mono text-xs text-ink"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO FIT (Pure White) */}
      <section className="py-16 md:py-24 bg-pureWhite border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                STUDIO FIT
              </span>
            </div>
            <SplitHeadline as="h2" className="font-section-h2 text-ink">
              Clear fit means{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                better work.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FadeUp>
              <div className="h-full rounded-card-lg bg-warmCanvas/50 border border-borderNeutral p-7 sm:p-9 space-y-5">
                <span className="inline-block font-mono text-xs uppercase tracking-technical text-ink font-semibold px-3 py-1 rounded-full border border-ink bg-electricLime">
                  IDEAL PARTNERSHIP
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  A good fit if…
                </h3>
                <ul className="space-y-3.5 pt-3 border-t border-borderNeutral">
                  {STUDIO_GOOD_FIT.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                        <Check className="w-3 h-3" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.06}>
              <div className="h-full rounded-card-lg bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-5">
                <span className="inline-block font-mono text-xs uppercase tracking-technical text-softGraphite font-medium px-3 py-1 rounded-full bg-warmCanvas border border-borderNeutral">
                  NOT THE RIGHT MATCH
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                  Probably not a fit if…
                </h3>
                <ul className="space-y-3.5 pt-3 border-t border-borderNeutral">
                  {STUDIO_NOT_FIT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-softGraphite"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-borderNeutral bg-warmCanvas text-ink">
                        <X className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* WORKING AGREEMENTS (Warm Canvas) */}
      <section className="py-16 md:py-24 bg-warmCanvas border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                WORKING AGREEMENTS
              </span>
            </div>
            <SplitHeadline as="h2" className="font-section-h2 text-ink">
              What you can hold us{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                to in writing.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKING_AGREEMENTS.map((item, idx) => (
              <FadeUp key={item.num} delay={idx * 0.04}>
                <div className="h-full rounded-card bg-pureWhite border border-borderNeutral p-6 space-y-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink bg-electricLime font-mono text-xs font-bold text-ink">
                    {item.num}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-softGraphite leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <div className="mt-6 rounded-card bg-pureWhite border border-borderNeutral px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold shrink-0">
              WHAT WE DO NOT DO
            </span>
            <p className="text-sm text-softGraphite">
              No off-the-shelf template swaps · No surprise charges · No agency-held client logins · No ad account management
            </p>
          </div>
        </div>
      </section>

      {/* COMPACT DARK FINAL CTA (Pure White) */}
      <section className="py-16 md:py-24 bg-pureWhite">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-card-lg border border-ink bg-ink px-7 py-10 text-pureWhite shadow-floating md:px-12 md:py-12">
            <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                    DIRECT COLLABORATION
                  </p>
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-editorial leading-[1.12] text-pureWhite sm:text-3xl lg:text-[36px]">
                  Ready to build directly with the{' '}
                  <span className="font-serif italic font-normal text-electricLime lg:whitespace-nowrap">
                    person shipping it?
                  </span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-pureWhite/75">
                  Share what you need built for honest feedback and tailored next steps.
                </p>
              </div>

              <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'studio_cta' })}
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>

                {isWorkVisible && (
                  <Link
                    to="/work"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-pureWhite/20 bg-softGraphite px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-pureWhite/15"
                  >
                    <span>See the Work</span>
                    <ArrowRight className="h-4 w-4 text-electricLime" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
