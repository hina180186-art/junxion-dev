import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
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

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Services — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (Playful Precision Asymmetric Split with Dark Framed Hairline Stack) */}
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

            {/* Right Dark-Framed Isometric 3-Tier Pillar Stack */}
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

      {/* PILLAR 1 — BUILD (FLAGSHIP LARGEST BLOCK ON #FFFFFF) */}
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

      {/* PILLAR 2 — BRAND (Warm Canvas) */}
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

      {/* PILLAR 3 — GROW (Pure White) */}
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

      {/* HOW SCOPING WORKS (Clean Dark Ink Band — Zero Radial Blur Blobs) */}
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
