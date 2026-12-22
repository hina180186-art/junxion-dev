import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  Dumbbell,
  Info,
  Rocket,
  ShoppingBag,
  Stethoscope,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { FinalCtaBand } from '../components/home/FinalCtaBand';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import {
  AnimatedAccordion,
  BentoGrid,
  BentoTile,
  LocalNav,
  MOTION_EASE,
  MonotonicStepRail,
  Pinned,
  ScrollTrack,
  TILE_SPRING,
  ZoomFrame,
  useIsDesktop,
  useMonotonicStepRail,
  useReducedMotion,
} from '../lib/motion';
import { trackEvent } from '../lib/analytics';

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  deliverables: string[];
  note?: string;
  featured?: boolean;
}

const BUILD_SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    title: 'Website Design & Development',
    desc: 'Custom-coded business sites and landing pages engineered for fast loading, clarity, and enquiries.',
    featured: true,
    deliverables: [
      'Custom responsive design',
      'Clean React & TypeScript build',
      'Search-ready HTML, metadata & sitemap',
      'Manageable content structure',
      'WhatsApp & validated enquiry flows',
      'Launch and handover notes',
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Stores',
    desc: 'Fast online storefronts with structured product catalogues and mobile checkout flows.',
    deliverables: [
      'Catalogue architecture & filters',
      'Responsive product & cart layouts',
      'Checkout & payment integration setup',
      'Mobile speed verification',
    ],
  },
  {
    id: 'apps',
    title: 'Apps & Web Platforms',
    desc: 'Custom dashboards, client portals, and internal tools built around real workflows.',
    deliverables: [
      'User flows & wireframes',
      'Interface design system',
      'Front-end and back-end build',
      'Database, login & deployment',
    ],
  },
  {
    id: 'automation',
    title: 'Automation & WhatsApp Systems',
    desc: 'Repetitive enquiry intake, notifications, and routing connected directly to WhatsApp.',
    deliverables: [
      'WhatsApp enquiry & booking flows',
      'Lead capture & instant alerts',
      'Sheet / CRM integrations',
      'AI-assisted structured replies',
    ],
  },
];

const BRAND_SERVICES: ServiceItem[] = [
  {
    id: 'branding',
    title: 'Branding & Logo Systems',
    desc: 'A wordmark and cohesive visual system ready for web, social profiles, and print.',
    featured: true,
    deliverables: [
      'Logo suite & usage variants',
      'Colour and typography system',
      'Brand guidelines (PDF)',
      'Social profile & stationery kit',
    ],
  },
  {
    id: 'social-print',
    title: 'Social Media & Print Creatives',
    desc: 'Posters, post designs, and story templates aligned to one identity, ready to publish.',
    note: 'Creative delivery only; no social account management.',
    deliverables: [
      'Visual direction & grids',
      'Posters & print-ready exports',
      'Post and story templates',
      'Campaign creative packs',
    ],
  },
];

const GROW_SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    title: 'Technical & On-Page SEO Foundations',
    desc: 'Search-ready architecture, semantic HTML, metadata, structured data, and sitemap setup.',
    featured: true,
    deliverables: [
      'Semantic HTML & heading hierarchy',
      'Unique titles, meta descriptions & canonicals',
      'Structured JSON-LD schema setup',
      'XML sitemap, robots & Core Web Vitals checks',
    ],
  },
  {
    id: 'ad-creatives',
    title: 'Ad Creatives for Meta & Google',
    desc: 'Static and motion ad creatives with copy formatted for Meta and Google campaigns.',
    deliverables: [
      'Static & motion ad concepts',
      'Headlines & primary ad copy',
      'Structured testing variations',
      'Platform-ready aspect ratios',
    ],
  },
  {
    id: 'ai-visuals',
    title: 'AI Product Visuals',
    desc: 'Refined product scenes and lifestyle sets created without a traditional studio shoot.',
    deliverables: [
      'AI-generated product compositions',
      'Clean lifestyle backdrops',
      'Retouched final high-res exports',
      'Ad-ready aspect formats',
    ],
  },
];

const QUOTE_STEPS = [
  {
    num: '01',
    title: 'Scope',
    description: 'Every page, feature, and integration is agreed in writing before work starts.',
  },
  {
    num: '02',
    title: 'Timeline',
    description: 'Milestone checkpoints and delivery windows scheduled upfront before kickoff.',
  },
  {
    num: '03',
    title: 'Price',
    description: 'One written fixed quote locked for the agreed scope — zero surprise add-ons.',
  },
  {
    num: '04',
    title: 'Handover',
    description: 'Source code, design files, domains, and hosting accounts handed over in your name.',
  },
] as const;

const QUOTE_DRIVERS = [
  {
    num: '01',
    title: 'Number of pages and features',
    detail: 'Page count, custom user flows, e-commerce catalogue size, or dashboard tools required.',
  },
  {
    num: '02',
    title: 'Integrations',
    detail: 'WhatsApp enquiry routing, store payments, booking flows, or sheet and CRM connections.',
  },
  {
    num: '03',
    title: 'Content and brand readiness',
    detail: 'Whether identity files, visuals, and copy are ready or included within the project scope.',
  },
  {
    num: '04',
    title: 'Timeline',
    detail: 'Target launch window and checkpoint cadence agreed before kickoff.',
  },
] as const;

interface TypicalScopeItem {
  id: string;
  label: string;
  heading: string;
  summary: string;
  pillarHint: string;
  inclusions: [string, string, string];
  icon: LucideIcon;
}

const TYPICAL_SCOPES: TypicalScopeItem[] = [
  {
    id: 'clinics',
    label: 'Clinics',
    heading: 'Clinics & Healthcare',
    summary: 'Patient booking flows, clear service pages, and search-ready local foundations built for trust.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Structured treatment and specialist overview pages',
      'Online booking and patient enquiry intake flows',
      'Search-ready HTML with WhatsApp appointment routing',
    ],
    icon: Stethoscope,
  },
  {
    id: 'gyms',
    label: 'Gyms',
    heading: 'Gyms & Fitness Studios',
    summary: 'Membership conversion pages, schedule displays, and instant WhatsApp trial capture.',
    pillarHint: 'BUILD + GROW',
    inclusions: [
      'Clear membership and coaching programme pages',
      'Mobile-friendly class schedule displays',
      'Direct WhatsApp trial lead capture',
    ],
    icon: Dumbbell,
  },
  {
    id: 'restaurants',
    label: 'Restaurants',
    heading: 'Restaurants & Hospitality',
    summary: 'Mobile digital menus and direct table enquiry journeys paired with launch visuals.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Fast mobile digital menu presentation',
      'Direct reservation or WhatsApp booking flow',
      'Brand posters, social packs, and campaign visuals',
    ],
    icon: Utensils,
  },
  {
    id: 'shops',
    label: 'Shops',
    heading: 'Shops & Retail',
    summary: 'Fast online storefronts, visual ad creatives, and clean mobile checkout flows.',
    pillarHint: 'BUILD + GROW',
    inclusions: [
      'Storefront catalogue setup and product navigation',
      'Custom responsive checkout and store configuration',
      'Ad creatives for Meta & Google and AI product visuals',
    ],
    icon: ShoppingBag,
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    heading: 'Real Estate & Property',
    summary: 'Property showcases paired with viewing request forms and automated WhatsApp routing.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Dedicated property showcase and project pages',
      'Buyer enquiry and scheduled viewing intake',
      'Automated WhatsApp notifications and lead capture',
    ],
    icon: Building2,
  },
  {
    id: 'startups',
    label: 'Startups',
    heading: 'Startups & Platforms',
    summary: 'Focused launch sites, custom client portals, and web platforms engineered cleanly.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Custom launch website and brand identity kit',
      'User flows, wireframes, and product interface design',
      'Front-end and back-end build with database and login',
    ],
    icon: Rocket,
  },
];

const LOCAL_NAV_ITEMS = [
  { id: 'build', label: 'Build' },
  { id: 'brand', label: 'Brand' },
  { id: 'grow', label: 'Grow' },
  { id: 'how-we-quote', label: 'How we quote' },
  { id: 'typical-scope', label: 'Scope by business' },
] as const;

const SERVICES_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://junxion.dev/services' },
  ],
};

function ServiceCardContent({
  item,
  index,
  isMobile,
  isOpen,
  onToggle,
}: {
  item: ServiceItem;
  index: number;
  isMobile: boolean;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <BentoTile
      index={index}
      surface="paper"
      className={`h-full flex flex-col justify-between ${item.featured ? 'md:col-span-2' : ''}`}
    >
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-base text-ink/75 leading-relaxed max-w-[60ch]">
          {item.desc}
        </p>

        {/* Desktop always visible checklist */}
        {!isMobile ? (
          <ul
            className={`mt-6 pt-5 border-t border-borderNeutral grid gap-2.5 ${
              item.featured ? 'sm:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {item.deliverables.map((del) => (
              <li key={del} className="flex items-start gap-2.5 text-sm text-ink">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                  <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span>{del}</span>
              </li>
            ))}
          </ul>
        ) : (
          /* Mobile collapsible scope accordion so /services stays scannable */
          <div className="mt-4 pt-2 border-t border-borderNeutral">
            <AnimatedAccordion
              id={`service-scope-${item.id}`}
              title={isOpen ? 'Hide scope details' : 'View scope details'}
              isOpen={isOpen}
              onToggle={onToggle}
            >
              <ul className="space-y-2.5">
                {item.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                      <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </AnimatedAccordion>
          </div>
        )}
      </div>

      {item.note && (
        <p className="mt-4 pt-3 border-t border-borderNeutral/80 text-xs text-ink/70 leading-relaxed">
          {item.note}
        </p>
      )}
    </BentoTile>
  );
}

function QuoteFormatPreview({ activeIndex }: { activeIndex: number }) {
  const safeIdx = Math.max(0, Math.min(QUOTE_STEPS.length - 1, activeIndex));
  return (
    <div className="rounded-[24px] border border-warmCanvas/15 bg-softGraphite p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-warmCanvas/15 pb-3.5">
        <span className="font-mono text-xs uppercase tracking-technical text-warmCanvas/80">
          Written Proposal Format
        </span>
        <span className="rounded-full border border-warmCanvas/20 bg-ink px-3 py-1 font-mono text-xs uppercase tracking-technical text-electricLime">
          Format preview · Not a real quote
        </span>
      </div>

      <div className="space-y-2.5">
        {QUOTE_STEPS.map((step, idx) => {
          const active = idx === safeIdx;
          const completed = idx <= safeIdx;
          return (
            <div
              key={step.num}
              className={`rounded-[16px] border px-4 py-3.5 transition-colors duration-200 ${
                active
                  ? 'border-electricLime bg-ink'
                  : completed
                  ? 'border-warmCanvas/25 bg-ink/60'
                  : 'border-warmCanvas/10 bg-ink/30'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      completed ? 'text-electricLime' : 'text-warmCanvas/60'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span className="font-display text-sm font-bold text-pureWhite">
                    {step.title}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    active ? 'bg-electricLime' : completed ? 'bg-warmCanvas/60' : 'bg-warmCanvas/20'
                  }`}
                />
              </div>
              {/* Schematic non-numeric document bars */}
              <div className="mt-2.5 space-y-1.5" aria-hidden="true">
                <div
                  className={`h-2 rounded-full ${
                    active ? 'w-5/6 bg-warmCanvas/35' : 'w-3/4 bg-warmCanvas/15'
                  }`}
                />
                <div
                  className={`h-2 rounded-full ${
                    active ? 'w-2/3 bg-electricLime/45' : 'w-1/2 bg-warmCanvas/10'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HowWeQuotePinnedStory({
  activeQuoteIdx,
  setActiveQuoteIdx,
}: {
  activeQuoteIdx: number;
  setActiveQuoteIdx: (idx: number) => void;
}) {
  const isDesktop = useIsDesktop(1024);
  const reducedMotion = useReducedMotion();
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const mobileRail = useMonotonicStepRail({
    targetRef: mobileTrackRef,
    stepCount: QUOTE_STEPS.length,
    thresholds: [0.05, 0.3, 0.56, 0.8],
    offset: ['start 85%', 'end 70%'],
    reducedMotion,
  });

  if (!isDesktop) {
    return (
      <section
        id="how-we-quote"
        aria-labelledby="how-we-quote-heading"
        className="scroll-mt-32 rounded-t-[28px] bg-ink text-pureWhite py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
              — How we quote
            </p>
            <h2
              id="how-we-quote-heading"
              className="font-section-h2 mt-3 text-pureWhite opacity-100"
            >
              A written quote before any work starts.
            </h2>
            <p className="mt-3 text-base text-warmCanvas/80 leading-relaxed">
              Four clear sections confirmed in writing upfront — no rate cards, no hidden add-ons.
            </p>
          </div>

          <div ref={mobileTrackRef} className="space-y-8">
            <MonotonicStepRail
              steps={QUOTE_STEPS}
              activeIndex={mobileRail.activeIndex}
              progress={mobileRail.progress}
              tone="dark"
              onSelectStep={(idx) => setActiveQuoteIdx(idx)}
            />
            <QuoteFormatPreview activeIndex={Math.max(0, mobileRail.activeIndex)} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="how-we-quote"
      aria-labelledby="how-we-quote-heading"
      className="scroll-mt-32 rounded-t-[32px] bg-ink text-pureWhite"
    >
      <ScrollTrack heightClass="lg:h-[220svh]">
        {(trackProgress) => (
          <PinnedQuoteInner
            trackProgress={trackProgress}
            activeQuoteIdx={activeQuoteIdx}
            setActiveQuoteIdx={setActiveQuoteIdx}
          />
        )}
      </ScrollTrack>
    </section>
  );
}

function PinnedQuoteInner({
  trackProgress,
  activeQuoteIdx,
  setActiveQuoteIdx,
}: {
  trackProgress: ReturnType<typeof useMonotonicStepRail>['progress'];
  activeQuoteIdx: number;
  setActiveQuoteIdx: (idx: number) => void;
}) {
  const reducedMotion = useReducedMotion();
  const rail = useMonotonicStepRail({
    externalProgress: trackProgress,
    stepCount: QUOTE_STEPS.length,
    thresholds: [0.02, 0.28, 0.54, 0.78],
    reducedMotion,
  });

  useEffect(() => {
    if (rail.activeIndex >= 0 && rail.activeIndex !== activeQuoteIdx) {
      setActiveQuoteIdx(rail.activeIndex);
    }
  }, [rail.activeIndex, activeQuoteIdx, setActiveQuoteIdx]);

  const displayIdx = rail.activeIndex >= 0 ? rail.activeIndex : activeQuoteIdx;

  return (
    <Pinned topClass="lg:top-[122px] lg:h-[calc(100svh-122px)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                — How we quote
              </p>
              <h2
                id="how-we-quote-heading"
                className="font-section-h2 mt-3 text-pureWhite opacity-100"
              >
                A written quote before any work starts.
              </h2>
            </div>

            <MonotonicStepRail
              steps={QUOTE_STEPS}
              activeIndex={displayIdx}
              progress={rail.progress}
              tone="dark"
              onSelectStep={(idx) => setActiveQuoteIdx(idx)}
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <QuoteFormatPreview activeIndex={displayIdx} />
            <div className="max-w-[340px] ml-auto">
              <HairlineFigure
                kind="quoting"
                externalActive={displayIdx}
                compact
                borderless
                ariaLabel="Interactive quoting layer schematic"
              />
            </div>
          </div>
        </div>
      </div>
    </Pinned>
  );
}

export function Services() {
  const [searchParams] = useSearchParams();
  const isDesktop = useIsDesktop(768);
  const reducedMotion = useReducedMotion();

  const initialIndustry = useMemo(() => {
    const param = (searchParams.get('industry') ?? '').trim().toLowerCase();
    return TYPICAL_SCOPES.some((item) => item.id === param) ? param : TYPICAL_SCOPES[0].id;
  }, [searchParams]);

  const [activeBusinessId, setActiveBusinessId] = useState<string>(initialIndustry);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState<number>(0);
  const [openMobileCards, setOpenMobileCards] = useState<Record<string, boolean>>({
    websites: true,
    branding: true,
    seo: true,
  });

  useEffect(() => {
    const param = (searchParams.get('industry') ?? '').trim().toLowerCase();
    if (TYPICAL_SCOPES.some((item) => item.id === param)) {
      setActiveBusinessId(param);
    }
  }, [searchParams]);

  const selectedScope =
    TYPICAL_SCOPES.find((item) => item.id === activeBusinessId) ?? TYPICAL_SCOPES[0];
  const SelectedScopeIcon = selectedScope.icon;

  const toggleMobileCard = (id: string) => {
    setOpenMobileCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToQuote = () => {
    const el = document.getElementById('how-we-quote');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Services | Websites, Branding & SEO — JUNXION Studio"
        description="Explore BUILD, BRAND, and GROW services at JUNXION Studio: custom websites, online stores, apps, branding, SEO foundations, and ad creatives."
        jsonLd={SERVICES_BREADCRUMB_SCHEMA}
      />

      {/* 1. HERO (Warm Canvas, Immediate Opacity 1 LCP) */}
      <section className="relative bg-architectural-grid py-20 md:py-28 border-b border-borderNeutral">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70 font-medium">
                — Services
              </p>

              <h1 className="font-display-hero mt-4 text-ink">
                <span className="whitespace-nowrap">Build it.</span>{' '}
                <span className="whitespace-nowrap">Brand it.</span>{' '}
                <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 whitespace-nowrap">
                  Grow it.
                </span>
              </h1>

              <p className="font-body-fluid mt-6 text-ink/75">
                Every engagement is custom-scoped in writing after a brief discovery conversation.
                Three clear pillars, one accountable lead.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'services_hero' })}
                  className="btn-shine-sweep group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>Request a quote</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>How we quote</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ZoomFrame className="rounded-[24px] md:rounded-[28px] border border-ink bg-ink p-4 sm:p-5 shadow-floating">
                <HairlineFigure
                  kind="pillars"
                  borderless
                  ariaLabel="Three service pillar layers: Build, Brand, and Grow"
                />
              </ZoomFrame>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY LOCAL SUB-NAV */}
      <LocalNav items={LOCAL_NAV_ITEMS} ariaLabel="Services navigation" />

      {/* 2. PILLAR 1 — BUILD (Pure White Overlapping Sheet) */}
      <section
        id="build"
        className="scroll-mt-32 rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Build
              </p>
              <h2 className="font-section-h2 mt-3 text-ink">
                Websites, stores, apps and automation.
              </h2>
              <p className="mt-3 text-base text-ink/75 max-w-[60ch]">
                Custom-coded products engineered to turn visits into enquiries, bookings, and sales.
              </p>
            </div>

            <Link
              to="/contact?service=build"
              className="group inline-flex min-h-[48px] shrink-0 self-start md:self-auto items-center gap-2 rounded-full border border-ink bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Request a Build quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>

          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {BUILD_SERVICES.map((item, idx) => (
              <ServiceCardContent
                key={item.id}
                item={item}
                index={idx}
                isMobile={!isDesktop}
                isOpen={Boolean(openMobileCards[item.id])}
                onToggle={() => toggleMobileCard(item.id)}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* 3. PILLAR 2 — BRAND (Warm Canvas Overlapping Sheet) */}
      <section
        id="brand"
        className="scroll-mt-32 rounded-t-[28px] md:rounded-t-[32px] bg-warmCanvas border-t border-borderNeutral py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Brand
              </p>
              <h2 className="font-section-h2 mt-3 text-ink">
                Identity systems people remember.
              </h2>
              <p className="mt-3 text-base text-ink/75 max-w-[60ch]">
                Unified logos, visual guidelines, posters, and social design kits delivered ready to publish.
              </p>
            </div>

            <Link
              to="/contact?service=brand"
              className="group inline-flex min-h-[48px] shrink-0 self-start md:self-auto items-center gap-2 rounded-full border border-ink bg-ink px-7 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Request a Brand quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>

          <BentoGrid className="grid-cols-1 md:grid-cols-2">
            {BRAND_SERVICES.map((item, idx) => (
              <ServiceCardContent
                key={item.id}
                item={{ ...item, featured: false }}
                index={idx}
                isMobile={!isDesktop}
                isOpen={Boolean(openMobileCards[item.id])}
                onToggle={() => toggleMobileCard(item.id)}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* 4. PILLAR 3 — GROW (Pure White Overlapping Sheet) */}
      <section
        id="grow"
        className="scroll-mt-32 rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite border-t border-borderNeutral py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Grow
              </p>
              <h2 className="font-section-h2 mt-3 text-ink">
                SEO foundations and ad creatives.
              </h2>
              <p className="mt-3 text-base text-ink/75 max-w-[60ch]">
                Search-ready technical foundations, ad creatives for Meta &amp; Google, and AI product visuals.
              </p>
            </div>

            <Link
              to="/contact?service=grow"
              className="group inline-flex min-h-[48px] shrink-0 self-start md:self-auto items-center gap-2 rounded-full border border-ink bg-ink px-7 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <span>Request a Grow quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>

          <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {GROW_SERVICES.map((item, idx) => (
              <ServiceCardContent
                key={item.id}
                item={{ ...item, featured: false }}
                index={idx}
                isMobile={!isDesktop}
                isOpen={Boolean(openMobileCards[item.id])}
                onToggle={() => toggleMobileCard(item.id)}
              />
            ))}
          </BentoGrid>

          <div className="mt-6 rounded-[20px] border border-borderNeutral bg-warmCanvas/70 px-5 py-4 flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink mt-0.5">
              <Info className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </span>
            <p className="text-sm text-ink leading-relaxed">
              GROW covers creative, visual production, and search-ready technical foundations — not
              ongoing ad account management or media buying.
            </p>
          </div>
        </div>
      </section>

      {/* 5. PINNED "HOW WE QUOTE" STORY (#141512 Ink Sheet) */}
      <HowWeQuotePinnedStory
        activeQuoteIdx={activeQuoteIdx}
        setActiveQuoteIdx={setActiveQuoteIdx}
      />

      {/* 6. "WHAT SHAPES YOUR QUOTE" (Open Editorial Hairline List — NO Cards) */}
      <section
        aria-labelledby="quote-drivers-heading"
        className="rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite py-16 md:py-24 border-b border-borderNeutral"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — Quote drivers
            </p>
            <h2 id="quote-drivers-heading" className="font-section-h2 mt-3 text-ink">
              What shapes your quote.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
            {QUOTE_DRIVERS.map((driver) => (
              <div
                key={driver.num}
                className="border-t border-borderNeutral py-6 flex items-start gap-5"
              >
                <span className="font-mono text-xs font-semibold tracking-technical text-ink/70 tabular-nums pt-1">
                  {driver.num}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{driver.title}</h3>
                  <p className="mt-1.5 text-sm sm:text-base text-ink/75 leading-relaxed">
                    {driver.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. "TYPICAL SCOPE BY BUSINESS" (Warm Canvas — ?industry= Deep Link Ready) */}
      <section
        id="typical-scope"
        aria-labelledby="typical-scope-heading"
        className="scroll-mt-32 bg-warmCanvas py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Typical scope
              </p>
              <h2 id="typical-scope-heading" className="font-section-h2 mt-3 text-ink">
                Typical scope by business.
              </h2>
              <p className="mt-3 text-base text-ink/75 max-w-[60ch]">
                Every build is custom-scoped around your goals. Select an industry to see common
                starting points.
              </p>
            </div>

            <span className="inline-flex items-center self-start md:self-auto px-3.5 py-1.5 rounded-full border border-borderNeutral bg-pureWhite font-mono text-xs uppercase tracking-technical text-ink/70">
              Sample scope · Customized per project
            </span>
          </div>

          {/* Desktop 6-Tab Selector with layoutId active indicator (>= lg) */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
            <div
              role="tablist"
              aria-label="Select business type for typical scope"
              className="lg:col-span-5 space-y-2"
            >
              {TYPICAL_SCOPES.map((item) => {
                const active = item.id === selectedScope.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`scope-tab-${item.id}`}
                    aria-selected={active}
                    aria-controls={`scope-panel-${item.id}`}
                    onClick={() => setActiveBusinessId(item.id)}
                    className={`relative w-full flex items-center justify-between gap-3 min-h-[54px] px-5 py-3.5 rounded-[18px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      active
                        ? 'text-pureWhite'
                        : 'border border-borderNeutral bg-pureWhite text-ink hover:border-ink/40'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="services-scope-tab-bg"
                        transition={reducedMotion ? { duration: 0 } : TILE_SPRING}
                        className="absolute inset-0 -z-0 rounded-[18px] bg-ink"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? 'text-electricLime' : 'text-ink/70'}`}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-bold">{item.label}</span>
                    </span>
                    <span
                      className={`relative z-10 font-mono text-xs uppercase tracking-technical ${
                        active ? 'text-electricLime' : 'text-ink/70'
                      }`}
                    >
                      {item.pillarHint}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedScope.id}
                  role="tabpanel"
                  id={`scope-panel-${selectedScope.id}`}
                  aria-labelledby={`scope-tab-${selectedScope.id}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.22, ease: MOTION_EASE }}
                  className="rounded-[28px] bg-pureWhite border border-borderNeutral p-8 space-y-6 shadow-card"
                >
                  <div className="flex items-center gap-3 border-b border-borderNeutral pb-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] border border-ink bg-electricLime text-ink">
                      <SelectedScopeIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                        {selectedScope.pillarHint}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-ink">
                        {selectedScope.heading}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base text-ink/75 leading-relaxed">{selectedScope.summary}</p>

                  <ul className="space-y-3">
                    {selectedScope.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-[15px] text-ink">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                          <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-borderNeutral">
                    <Link
                      to={`/contact?industry=${selectedScope.id}`}
                      className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink"
                    >
                      <span>Scope a {selectedScope.label.toLowerCase()} project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Accessible Accordion (< lg) */}
          <div className="lg:hidden rounded-[24px] border border-borderNeutral bg-pureWhite px-5 py-2 shadow-card">
            {TYPICAL_SCOPES.map((item) => {
              const Icon = item.icon;
              return (
                <AnimatedAccordion
                  key={item.id}
                  id={`mobile-scope-${item.id}`}
                  title={item.heading}
                  meta={<Icon className="h-4 w-4 shrink-0 text-ink/70" strokeWidth={1.7} aria-hidden="true" />}
                  isOpen={activeBusinessId === item.id}
                  onToggle={() => setActiveBusinessId(activeBusinessId === item.id ? '' : item.id)}
                >
                  <p className="text-sm text-ink/75 leading-relaxed mb-3">{item.summary}</p>
                  <ul className="space-y-2.5 mb-4">
                    {item.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-ink">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                          <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contact?industry=${item.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-pureWhite"
                  >
                    <span>Scope a {item.label.toLowerCase()} project</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </AnimatedAccordion>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. SHARED FINAL CTA BAND */}
      <FinalCtaBand id="services-final-cta" />
    </div>
  );
}
