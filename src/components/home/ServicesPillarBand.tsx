import { type CSSProperties, type MouseEvent as ReactMouseEvent, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Check } from 'lucide-react';
import { Reveal, useDesktopFinePointer, useReducedMotion } from '../MotionPrimitives';

interface PillarSpec {
  id: 'build' | 'brand' | 'grow';
  tag: string;
  title: string;
  summary: string;
  href: string;
  subServices: string[];
}

const SERVICE_PILLARS: PillarSpec[] = [
  {
    id: 'build',
    tag: 'BUILD',
    title: 'Websites, Stores & Apps',
    summary: 'Custom-coded digital products engineered for conversion, speed, and reliability.',
    href: '/services#build',
    subServices: ['Website Design & Development', 'E-commerce', 'App Development'],
  },
  {
    id: 'brand',
    tag: 'BRAND',
    title: 'Identity & Visual Systems',
    summary: 'Unified logos, posters, and social visual kits so your business looks established.',
    href: '/services#brand',
    subServices: ['Branding & Logos', 'Posters & Social Creatives'],
  },
  {
    id: 'grow',
    tag: 'GROW',
    title: 'Search, Ads & Automation',
    summary: 'Technical search setup, AI ad visuals, and automated WhatsApp lead capture.',
    href: '/services#grow',
    subServices: [
      'SEO',
      'Paid Ads',
      'AI Ads (UGC and product ads)',
      'AI & WhatsApp Automation',
    ],
  },
];

const INDUSTRY_CHIPS = [
  'Clinics',
  'Gyms',
  'Restaurants',
  'Shops',
  'Real Estate',
  'Startups',
];

function PillarAbstractVisual({
  kind,
  reducedMotion,
}: {
  kind: 'build' | 'brand' | 'grow';
  reducedMotion: boolean;
}) {
  if (kind === 'build') {
    return (
      <div
        aria-hidden="true"
        className="rounded-control border border-pureWhite/15 bg-ink p-3"
      >
        <div className="flex items-center gap-1.5 border-b border-pureWhite/10 pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-electricLime" />
          <span className="h-1.5 w-1.5 rounded-full bg-pureWhite/30 transition-colors duration-300 group-hover:bg-electricLime/70 group-focus-visible:bg-electricLime/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-pureWhite/30 transition-colors duration-300 delay-100 group-hover:bg-electricLime/50 group-focus-visible:bg-electricLime/50" />
        </div>
        <div className="mt-2.5 grid grid-cols-12 gap-2">
          <span
            className={`col-span-7 h-7 rounded bg-pureWhite/10 transition-colors duration-300 ${
              reducedMotion
                ? ''
                : 'group-hover:bg-pureWhite/25 group-focus-visible:bg-pureWhite/25'
            }`}
          />
          <span
            className={`col-span-5 h-7 rounded bg-electricLime/75 transition-all duration-300 delay-75 ${
              reducedMotion
                ? ''
                : 'group-hover:bg-electricLime group-hover:shadow-limeGlow group-focus-visible:bg-electricLime'
            }`}
          />
        </div>
      </div>
    );
  }

  if (kind === 'brand') {
    return (
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-3 rounded-control border border-pureWhite/15 bg-ink p-3"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-electricLime/70 bg-softGraphite">
            <span
              className={`h-3.5 w-3.5 rotate-45 rounded-sm bg-electricLime transition-transform duration-500 ${
                reducedMotion
                  ? ''
                  : 'group-hover:rotate-[135deg] group-focus-visible:rotate-[135deg]'
              }`}
            />
          </span>
          <span className="h-2.5 w-12 rounded-full bg-pureWhite/25" />
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`h-6 w-6 rounded bg-warmCanvas transition-transform duration-300 ${
              reducedMotion
                ? ''
                : 'group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5'
            }`}
          />
          <span
            className={`h-6 w-6 rounded bg-electricLime transition-transform duration-300 delay-75 ${
              reducedMotion
                ? ''
                : 'group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5'
            }`}
          />
          <span
            className={`h-6 w-6 rounded border border-pureWhite/25 bg-ink transition-transform duration-300 delay-150 ${
              reducedMotion
                ? ''
                : 'group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5'
            }`}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-[58px] items-end justify-between gap-2 rounded-control border border-pureWhite/15 bg-ink px-4 pb-2.5 pt-3"
    >
      <div className="flex flex-1 items-end gap-2">
        <span
          className={`h-3 w-full origin-bottom rounded-t bg-pureWhite/20 transition-transform duration-300 ${
            reducedMotion ? '' : 'group-hover:scale-y-125 group-focus-visible:scale-y-125'
          }`}
        />
        <span
          className={`h-5 w-full origin-bottom rounded-t bg-pureWhite/30 transition-transform duration-300 delay-75 ${
            reducedMotion ? '' : 'group-hover:scale-y-110 group-focus-visible:scale-y-110'
          }`}
        />
        <span
          className={`h-7 w-full origin-bottom rounded-t bg-electricLime/65 transition-transform duration-300 delay-100 ${
            reducedMotion ? '' : 'group-hover:scale-y-115 group-focus-visible:scale-y-115'
          }`}
        />
        <span
          className={`h-9 w-full origin-bottom rounded-t bg-electricLime transition-transform duration-300 delay-150 ${
            reducedMotion ? '' : 'group-hover:scale-y-105 group-focus-visible:scale-y-105'
          }`}
        />
      </div>
      <svg
        viewBox="0 0 36 22"
        className="h-6 w-9 shrink-0 text-electricLime"
        fill="none"
      >
        <path
          d="M2 19L13 11L21 14L34 3M34 3H25M34 3V11"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={
            reducedMotion
              ? ''
              : 'transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5'
          }
        />
      </svg>
    </div>
  );
}

function InteractivePillarCard({
  pillar,
  finePointer,
  reducedMotion,
}: {
  pillar: PillarSpec;
  finePointer: boolean;
  reducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!finePointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);
  };

  const spotlightStyle = finePointer
    ? ({
        backgroundImage:
          'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(215, 243, 106, 0.14), transparent 72%)',
      } as CSSProperties)
    : undefined;

  return (
    <Link
      ref={cardRef}
      to={pillar.href}
      onMouseMove={handleMouseMove}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-card-lg border border-pureWhite/15 bg-softGraphite/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-electricLime hover:shadow-limeGlow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:p-7"
    >
      {finePointer && (
        <span
          aria-hidden="true"
          style={spotlightStyle}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}

      <div className="relative z-10">
        <PillarAbstractVisual kind={pillar.id} reducedMotion={reducedMotion} />

        <div className="mt-5 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-technical text-electricLime">
            {pillar.tag}
          </span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold tracking-editorial text-pureWhite sm:text-[26px]">
          {pillar.title}
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-pureWhite/75 sm:text-base">
          {pillar.summary}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-pureWhite/15 pt-5">
          {pillar.subServices.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] font-medium text-pureWhite sm:text-base"
            >
              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-electricLime text-ink">
                {item.includes('WhatsApp') ? (
                  <Bot className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <Check className="h-2.5 w-2.5" strokeWidth={2.75} aria-hidden="true" />
                )}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-pureWhite/15 pt-4 text-sm font-semibold text-electricLime transition-colors group-hover:text-pureWhite">
        <span>Explore {pillar.tag} scope</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function ServicesPillarBand() {
  const finePointer = useDesktopFinePointer();
  const reducedMotion = useReducedMotion();

  return (
    <div className="bg-pureWhite">
      <section
        id="services"
        aria-labelledby="services-band-heading"
        className="relative overflow-x-clip rounded-t-card-lg border-y border-softGraphite bg-ink py-14 text-warmCanvas md:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-softGraphite pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <div className="flex items-center gap-2.5">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
                    Services
                  </span>
                </div>
                <h2
                  id="services-band-heading"
                  className="mt-3 font-display text-3xl font-bold leading-tight tracking-editorial text-pureWhite sm:text-4xl lg:text-5xl"
                >
                  Everything needed to launch cleanly and{' '}
                  <span className="font-serif font-normal italic text-electricLime">grow.</span>
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.06}>
              <Link
                to="/services"
                className="group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <span>View Full Services</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          {/* 3 Interactive Spotlight Pillar Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={idx * 0.05}>
                <InteractivePillarCard
                  pillar={pillar}
                  finePointer={finePointer}
                  reducedMotion={reducedMotion}
                />
              </Reveal>
            ))}
          </div>

          {/* Static Non-Link Built For Row */}
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-softGraphite pt-6">
              <span className="mr-1 text-sm font-medium text-pureWhite/80">Built for</span>
              {INDUSTRY_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-pureWhite/25 bg-softGraphite px-4 py-1.5 text-[13px] font-medium text-pureWhite sm:text-sm"
                >
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
