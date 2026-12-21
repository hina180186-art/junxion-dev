import { type CSSProperties, type MouseEvent as ReactMouseEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Check } from 'lucide-react';
import { Reveal, useDesktopFinePointer, useReducedMotion } from '../MotionPrimitives';
import { HairlineFigure } from '../ui/HairlineFigure';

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
  const [cardHovered, setCardHovered] = useState(false);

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
          'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.06), transparent 72%)',
      } as CSSProperties)
    : undefined;

  return (
    <Link
      ref={cardRef}
      to={pillar.href}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => setCardHovered(false)}
      onFocus={() => setCardHovered(true)}
      onBlur={() => setCardHovered(false)}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-card-lg border border-pureWhite/15 bg-softGraphite/60 p-6 transition-[border-color,background-color,transform] duration-200 hover:border-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${
        reducedMotion ? '' : 'hover:-translate-y-0.5'
      }`}
    >
      {finePointer && (
        <span
          aria-hidden="true"
          style={spotlightStyle}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}

      <div className="relative z-10">
        <HairlineFigure
          kind={pillar.id}
          compact
          externalActive={cardHovered ? (pillar.id === 'grow' ? 3 : 2) : 0}
          restLabel={pillar.tag.toLowerCase()}
          ariaLabel={`${pillar.tag} isometric architectural illustration`}
        />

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
                  <Bot className="h-2.5 w-2.5" strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Check className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden="true" />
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
          strokeWidth={1.6}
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
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          {/* 3 Interactive Hairline + Spotlight Pillar Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
