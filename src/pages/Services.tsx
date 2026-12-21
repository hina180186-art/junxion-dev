import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Dumbbell,
  Info,
  Rocket,
  ShoppingBag,
  Stethoscope,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import { trackEvent } from '../lib/analytics';
import { isWorkVisible } from '../data/work';

interface ServiceSubCard {
  code: string;
  title: string;
  desc: string;
  deliverables: string[];
  note?: string;
}

const BUILD_CARDS: ServiceSubCard[] = [
  {
    code: '01',
    title: 'Websites',
    desc: 'Business sites, landing pages and online stores engineered to turn visits into enquiries and orders.',
    deliverables: [
      'Custom design',
      'Responsive build',
      'Search-ready HTML & metadata',
      'CMS or manageable content',
      'Store setup where needed',
      'Launch and handover guidance',
    ],
  },
  {
    code: '02',
    title: 'Apps & Web Platforms',
    desc: 'Dashboards, internal tools and customer-facing products.',
    deliverables: [
      'User flows',
      'Wireframes',
      'Interface design',
      'Front-end and back-end build',
      'Database and login',
      'Deployment',
    ],
  },
  {
    code: '03',
    title: 'Automation & WhatsApp Systems',
    desc: 'Repetitive inquiry intake and routing, handled automatically.',
    deliverables: [
      'WhatsApp enquiry and booking flows',
      'Lead capture',
      'Automated notifications',
      'Sheet / CRM connections',
      'AI-assisted replies',
    ],
  },
];

const BRAND_CARDS: ServiceSubCard[] = [
  {
    code: '01',
    title: 'Branding & Logo',
    desc: 'A wordmark and clear identity system ready for your website, social profiles, and print.',
    deliverables: [
      'Logo suite',
      'Colour and type system',
      'Brand guidelines (PDF)',
      'Social profile kit',
      'Business-card and stationery files',
    ],
  },
  {
    code: '02',
    title: 'Social Media & Print Creatives',
    desc: 'Posters, post and story designs that align around one identity, ready to publish.',
    note: 'Creative delivery only; no social account management.',
    deliverables: [
      'Content direction',
      'Posters and print creatives',
      'Post and story templates',
      'Campaign creative packs',
    ],
  },
];

const GROW_CARDS: ServiceSubCard[] = [
  {
    code: '01',
    title: 'Social Media Ad Creatives',
    desc: 'Ad creative and copy for Meta and Google with structured variations ready to test.',
    deliverables: [
      'Static and motion ad creatives for Meta and Google',
      'Concepts and ad copy',
      'Multiple variations for testing',
      'Platform-ready aspect ratios',
    ],
  },
  {
    code: '02',
    title: 'AI Product Visuals',
    desc: 'Product and lifestyle visual sets generated and refined cleanly without studio shoots.',
    deliverables: [
      'AI-generated product scenes',
      'Lifestyle backdrops',
      'Refined final exports',
      'Ad-ready aspect formats',
    ],
  },
];

const QUOTE_PILLARS = [
  {
    num: '01',
    title: 'Scope',
    detail: 'Pages, features, and integrations agreed in writing before work starts.',
  },
  {
    num: '02',
    title: 'Timeline',
    detail: 'Agreed milestone checkpoints scheduled upfront before kickoff.',
  },
  {
    num: '03',
    title: 'Price',
    detail: 'One fixed number locked in writing for the agreed scope.',
  },
  {
    num: '04',
    title: 'Handover',
    detail: 'Full source code, design files, domain, and hosting accounts handed over.',
  },
];

const QUOTE_DRIVERS = [
  {
    num: '01',
    title: 'Number of pages and features',
    detail: 'How many pages, custom user flows, or dashboard tools need to be designed and built.',
  },
  {
    num: '02',
    title: 'Integrations',
    detail: 'WhatsApp enquiry routing, store payments, booking flows, or sheet and CRM connections.',
  },
  {
    num: '03',
    title: 'Content and brand readiness',
    detail: 'Whether identity files, visuals, and copy exist already or are included in the build.',
  },
  {
    num: '04',
    title: 'Timeline',
    detail: 'The target delivery pace and checkpoint schedule required for your launch.',
  },
];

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
    summary: 'Patient booking flows, clear service pages, and local search foundations built for trust.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Structured treatment and doctor overview pages',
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
    summary: 'Mobile digital menus and direct table enquiry journeys.',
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
    summary: 'Fast product storefronts, visual ad creative, and clean checkout structure.',
    pillarHint: 'BUILD + GROW',
    inclusions: [
      'Storefront catalogue setup and product navigation',
      'Custom responsive checkout and store configuration',
      'Social ad creatives and AI product visual sets',
    ],
    icon: ShoppingBag,
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    heading: 'Real Estate & Property',
    summary: 'Property showcases paired with scheduled viewing forms and automated WhatsApp routing.',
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
    summary: 'Focused launch sites, custom client portals, and web platforms built cleanly.',
    pillarHint: 'BUILD + BRAND',
    inclusions: [
      'Custom launch website and brand identity kit',
      'User flows, wireframes, and product interface design',
      'Front-end and back-end build with database and login',
    ],
    icon: Rocket,
  },
];

const QUOTE_STEPS = [
  { num: '01', text: 'Share your project brief and target scope.' },
  { num: '02', text: 'Connect directly with your project lead to align on goals.' },
  { num: '03', text: 'Review a written scope, checkpoint schedule, and custom proposal.' },
  { num: '04', text: 'Kick off the build with direct checkpoint previews.' },
];

const PILLAR_JUMPS = [
  { label: '01 // BUILD', href: '/services#build', index: 0 },
  { label: '02 // BRAND', href: '/services#brand', index: 1 },
  { label: '03 // GROW', href: '/services#grow', index: 2 },
] as const;

function SubgridServiceCard({
  pillarLabel,
  card,
  surface = 'white',
}: {
  pillarLabel: string;
  card: ServiceSubCard;
  surface?: 'white' | 'canvas';
}) {
  const cardBg = surface === 'canvas' ? 'bg-warmCanvas/50' : 'bg-pureWhite';

  return (
    <div
      className={`rounded-card ${cardBg} border border-borderNeutral p-7 sm:p-8 flex flex-col gap-5 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink/40`}
    >
      <div className="pb-2">
        <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block mb-3 tabular-nums">
          {pillarLabel} · {card.code}
        </span>
        <h3 className="font-display text-2xl font-bold text-ink">{card.title}</h3>
      </div>

      <p className="text-sm sm:text-base text-softGraphite leading-relaxed pb-6">{card.desc}</p>

      <div className="pt-5 border-t border-borderNeutral pb-3">
        <span className="font-mono text-xs tracking-technical uppercase text-ink font-semibold block">
          Scope includes
        </span>
      </div>

      <ul className="space-y-2.5 pb-4">
        {card.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
              <Check className="w-3 h-3" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div>
        {card.note ? (
          <p className="pt-3 text-xs text-softGraphite leading-relaxed">{card.note}</p>
        ) : null}
      </div>
    </div>
  );
}

export function Services() {
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState<number>(0);
  const [activeBusinessId, setActiveBusinessId] = useState<string>(TYPICAL_SCOPES[0].id);

  const selectedScope =
    TYPICAL_SCOPES.find((item) => item.id === activeBusinessId) ?? TYPICAL_SCOPES[0];
  const SelectedScopeIcon = selectedScope.icon;

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Services — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* 1. HERO (Warm Canvas Grid + Dark Framed Hairline Pillar Stack) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <div className="lg:col-span-7">
              <FadeUp immediate>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                    SERVICES
                  </span>
                </div>
              </FadeUp>

              <SplitHeadline as="h1" immediate className="font-display-hero text-ink mb-5">
                Three pillars. Direct accountability for{' '}
                <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                  all of them.
                </span>
              </SplitHeadline>

              <FadeUp immediate delay={0.1}>
                <p className="font-body-fluid text-softGraphite max-w-2xl mb-8">
                  Every engagement is custom-scoped in writing after a brief discovery conversation.
                  Inspect what each pillar covers below.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {PILLAR_JUMPS.map((jump) => {
                    const isSelected = activePillarIdx === jump.index;
                    return (
                      <Link
                        key={jump.href}
                        to={jump.href}
                        onMouseEnter={() => setActivePillarIdx(jump.index)}
                        onFocus={() => setActivePillarIdx(jump.index)}
                        className={`inline-flex items-center px-4 py-2 min-h-[44px] rounded-full border font-mono text-xs uppercase tracking-technical transition-colors ${
                          isSelected
                            ? 'bg-ink text-pureWhite border-ink'
                            : 'bg-pureWhite hover:border-ink border-borderNeutral text-ink'
                        }`}
                      >
                        {jump.label}
                      </Link>
                    );
                  })}
                </div>
              </FadeUp>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-card-lg border border-ink bg-ink p-4 sm:p-5 text-pureWhite shadow-floating">
                <HairlineFigure
                  kind="pillars"
                  externalActive={activePillarIdx}
                  restLabel="3 pillars"
                  ariaLabel="Three interactive service pillar layers: Build, Brand, and Grow"
                />
                <p className="mt-3 px-1 font-mono text-[11px] uppercase tracking-technical text-mutedStone">
                  Hover pillar tabs or tap layers to inspect stack
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILLAR 1 — BUILD (Pure White) */}
      <section
        id="build"
        className="scroll-mt-28 bg-pureWhite border-b border-borderNeutral py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium block mb-2.5">
                01 // FLAGSHIP PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-ink mb-2">
                BUILD
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-ink">
                Websites, apps and automation that do real work.
              </p>
            </div>

            <Link
              to="/contact?service=build"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full border border-ink bg-electricLime hover:bg-ink text-ink hover:text-pureWhite text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Build Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6 md:gap-y-0">
            {BUILD_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="BUILD" card={card} surface="canvas" />
            ))}
          </div>

          {isWorkVisible && (
            <div className="mt-6 pt-5 border-t border-borderNeutral flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-mono uppercase tracking-technical text-softGraphite">
                Related work:
              </span>
              <Link
                to="/work"
                className="font-semibold text-ink hover:text-softGraphite underline decoration-ink/40 underline-offset-4 transition-colors"
              >
                See studio work →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. PILLAR 2 — BRAND (Warm Canvas) */}
      <section
        id="brand"
        className="scroll-mt-28 bg-warmCanvas border-b border-borderNeutral py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block mb-2.5">
                02 // IDENTITY PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-ink mb-2">
                BRAND
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-ink">
                An identity people remember.
              </p>
            </div>

            <Link
              to="/contact?service=brand"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full border border-ink bg-ink hover:bg-electricLime text-pureWhite hover:text-ink text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Brand Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-y-0">
            {BRAND_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="BRAND" card={card} surface="white" />
            ))}
          </div>

          {isWorkVisible && (
            <div className="mt-6 pt-5 border-t border-borderNeutral flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-mono uppercase tracking-technical text-softGraphite">
                Related work:
              </span>
              <Link
                to="/work"
                className="font-semibold text-ink hover:text-softGraphite underline decoration-ink/40 underline-offset-4 transition-colors"
              >
                See studio work →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 4. PILLAR 3 — GROW (Pure White) */}
      <section
        id="grow"
        className="scroll-mt-28 bg-pureWhite border-b border-borderNeutral py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block mb-2.5">
                03 // CREATIVE PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-ink mb-2">
                GROW
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-ink">
                Creative built to earn attention.
              </p>
            </div>

            <Link
              to="/contact?service=grow"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full border border-ink bg-ink hover:bg-electricLime text-pureWhite hover:text-ink text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Creative Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-y-0 mb-6">
            {GROW_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="GROW" card={card} surface="canvas" />
            ))}
          </div>

          <div className="rounded-card bg-warmCanvas border border-borderNeutral px-6 py-4 flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
              <Info className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </span>
            <p className="text-sm font-medium text-ink">
              GROW covers ad creative and visual production only—not ad account management or media
              buying.
            </p>
          </div>

          {isWorkVisible && (
            <div className="mt-6 pt-5 border-t border-borderNeutral flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-mono uppercase tracking-technical text-softGraphite">
                Related work:
              </span>
              <Link
                to="/work"
                className="font-semibold text-ink hover:text-softGraphite underline decoration-ink/40 underline-offset-4 transition-colors"
              >
                See studio work →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 5. TYPICAL SCOPE BY BUSINESS (Warm Canvas — Tabs Desktop, Accordion Mobile, Zero Client Claims) */}
      <section
        aria-labelledby="typical-scope-heading"
        className="bg-warmCanvas border-b border-borderNeutral py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                  TYPICAL SCOPE
                </span>
              </div>
              <SplitHeadline as="h2" id="typical-scope-heading" className="font-section-h2 text-ink">
                Typical scope by{' '}
                <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4">
                  business.
                </span>
              </SplitHeadline>
              <p className="mt-3 text-sm sm:text-base text-softGraphite leading-relaxed">
                Illustrative project inclusions by industry—every build is custom-scoped in writing
                around your actual goals.
              </p>
            </div>

            <span className="inline-flex items-center self-start md:self-auto px-3.5 py-1.5 rounded-full border border-borderNeutral bg-pureWhite font-mono text-xs uppercase tracking-technical text-softGraphite">
              Illustrative guide · Not past client work
            </span>
          </div>

          {/* Desktop 6-Tab Selector + Active Detail Panel (>= lg) */}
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
                    className={`w-full flex items-center justify-between gap-3 min-h-[52px] px-5 py-3.5 rounded-card border text-left transition-colors ${
                      active
                        ? 'bg-ink border-ink text-pureWhite'
                        : 'bg-pureWhite border-borderNeutral text-ink hover:border-ink/50'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? 'text-electricLime' : 'text-softGraphite'}`}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-bold">{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-technical ${
                        active ? 'text-electricLime' : 'text-softGraphite'
                      }`}
                    >
                      {item.pillarHint}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`scope-panel-${selectedScope.id}`}
              aria-labelledby={`scope-tab-${selectedScope.id}`}
              className="lg:col-span-7 rounded-card-lg bg-pureWhite border border-borderNeutral p-8 space-y-6 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderNeutral pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-control border border-ink bg-electricLime text-ink">
                    <SelectedScopeIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block">
                      Typical scope · {selectedScope.pillarHint}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      {selectedScope.heading}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-base text-softGraphite leading-relaxed">{selectedScope.summary}</p>

              <ul className="space-y-3 pt-1">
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
                  to="/contact"
                  className="group inline-flex items-center gap-2 min-h-[44px] rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink"
                >
                  <span>Scope a {selectedScope.label.toLowerCase()} project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Accessible Accordion (< lg) */}
          <div className="lg:hidden space-y-3">
            {TYPICAL_SCOPES.map((item) => {
              const isOpen = activeBusinessId === item.id;
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-card border border-borderNeutral bg-pureWhite overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mobile-scope-panel-${item.id}`}
                    onClick={() => setActiveBusinessId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-3 min-h-[56px] px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0 text-ink" strokeWidth={1.6} aria-hidden="true" />
                      <span className="font-display text-base font-bold text-ink">
                        {item.heading}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ink transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`mobile-scope-panel-${item.id}`}
                      className="px-5 pb-5 pt-3 border-t border-borderNeutral space-y-4"
                    >
                      <p className="text-sm text-softGraphite leading-relaxed">{item.summary}</p>
                      <ul className="space-y-2.5">
                        {item.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2.5 text-sm text-ink">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                              <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                            </span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW WE QUOTE (Dark #141512 Band — Lime Strokes Only + Quoting Hairline Figure) */}
      <section aria-labelledby="how-we-quote-heading" className="bg-ink text-pureWhite border-b border-softGraphite py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
                  HOW WE QUOTE
                </span>
              </div>
              <SplitHeadline as="h2" id="how-we-quote-heading" className="font-section-h2 text-pureWhite">
                A written quote before{' '}
                <span className="font-serif italic font-normal text-electricLime lg:whitespace-nowrap">
                  any work starts.
                </span>
              </SplitHeadline>
              <p className="mt-4 text-sm sm:text-base text-pureWhite/75 leading-relaxed max-w-xl">
                Hover or tap any stage below to see what is agreed upfront—no rate cards, no hidden
                add-ons.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-card-lg border border-pureWhite/15 bg-softGraphite/40 p-4">
                <HairlineFigure
                  kind="quoting"
                  externalActive={activeQuoteIdx}
                  restLabel="01 scope"
                  ariaLabel="Four interactive quoting layers: Scope, Timeline, Price, and Handover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUOTE_PILLARS.map((item, idx) => {
              const active = idx === activeQuoteIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onMouseEnter={() => setActiveQuoteIdx(idx)}
                  onFocus={() => setActiveQuoteIdx(idx)}
                  onClick={() => setActiveQuoteIdx(idx)}
                  aria-pressed={active}
                  className={`h-full rounded-card border p-6 text-left flex flex-col justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                    active
                      ? 'bg-softGraphite border-electricLime'
                      : 'bg-softGraphite/50 border-pureWhite/15 hover:border-pureWhite/35'
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime block tabular-nums">
                    {item.num}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold text-pureWhite">{item.title}</h3>
                    <p className="text-sm text-pureWhite/75 leading-relaxed">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. WHAT SHAPES YOUR QUOTE (Pure White) */}
      <section aria-labelledby="quote-drivers-heading" className="bg-pureWhite border-b border-borderNeutral py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                QUOTE DRIVERS
              </span>
            </div>
            <SplitHeadline as="h2" id="quote-drivers-heading" className="font-section-h2 text-ink">
              What shapes your{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4">
                quote.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUOTE_DRIVERS.map((driver) => (
              <div
                key={driver.num}
                className="rounded-card border border-borderNeutral bg-warmCanvas/50 p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-technical text-softGraphite tabular-nums">
                  {driver.num}
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{driver.title}</h3>
                <p className="text-sm text-softGraphite leading-relaxed">{driver.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HOW SCOPING WORKS CTA CARD (Warm Canvas Outer + Solid Dark Ink Panel) */}
      <section className="bg-warmCanvas py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-card-lg bg-ink border border-softGraphite text-pureWhite p-8 sm:p-10 lg:p-12 shadow-floating">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-pureWhite/15">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
                    HOW SCOPING WORKS
                  </span>
                </div>
                <SplitHeadline as="h2" className="font-section-h2 text-pureWhite">
                  Custom scope.{' '}
                  <span className="font-serif italic font-normal text-electricLime lg:whitespace-nowrap">
                    Clear plan.
                  </span>
                </SplitHeadline>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-auto">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'services_cta' })}
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-electricLime hover:bg-pureWhite text-ink text-base font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>

                {isWorkVisible && (
                  <Link
                    to="/work"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-softGraphite hover:bg-pureWhite/15 border border-pureWhite/20 text-pureWhite text-base font-semibold transition-colors"
                  >
                    <span>See the Work</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {QUOTE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-card bg-softGraphite/60 border border-pureWhite/15 p-6 space-y-3"
                >
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime block tabular-nums">
                    STEP {step.num}
                  </span>
                  <p className="text-sm sm:text-base text-pureWhite leading-relaxed font-medium">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
