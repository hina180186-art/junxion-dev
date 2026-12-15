import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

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
  { num: '02', text: 'Connect directly with the founder to align on goals.' },
  { num: '03', text: 'Review a written scope, checkpoint schedule, and custom proposal.' },
  { num: '04', text: 'Kick off the build with direct checkpoint previews.' },
];

function SubgridServiceCard({
  pillarLabel,
  card,
}: {
  pillarLabel: string;
  card: ServiceSubCard;
}) {
  return (
    <div className="rounded-[22px] bg-white border border-[#E6E0D4] p-7 sm:p-8 flex flex-col gap-5 md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 transition-all duration-200 hover:-translate-y-1 hover:border-[#B54D28]/40 hover:shadow-[0_18px_44px_-15px_rgba(22,21,19,0.08)]">
      <div className="pb-2">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-3">
          {pillarLabel} · {card.code}
        </span>
        <h3 className="font-sans text-2xl font-bold text-[#161513]">{card.title}</h3>
      </div>

      <p className="text-sm sm:text-base text-[#66615A] leading-relaxed pb-6">{card.desc}</p>

      <div className="pt-5 border-t border-[#E6E0D4] pb-3">
        <span className="font-mono text-xs tracking-[0.12em] text-[#B54D28] font-medium block">
          Scope includes
        </span>
      </div>

      <ul className="space-y-2.5 pb-4">
        {card.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-[#161513]">
            <Check className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5" strokeWidth={1.75} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div>
        {card.note ? (
          <p className="pt-3 text-xs text-[#66615A] leading-relaxed">{card.note}</p>
        ) : null}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Services — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-4">
                SERVICES
              </span>
            </FadeUp>

            <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-5">
              Three pillars. Direct founder accountability for{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                all of them.
              </span>
            </SplitHeadline>

            <FadeUp immediate delay={0.1}>
              <p className="font-body-fluid text-[#66615A] max-w-2xl mb-8">
                Every engagement is custom-scoped in writing after a brief discovery conversation.
                Inspect what each pillar covers below.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: '01 // BUILD', href: '/services#build' },
                  { label: '02 // BRAND', href: '/services#brand' },
                  { label: '03 // GROW', href: '/services#grow' },
                ].map((jump) => (
                  <Link
                    key={jump.href}
                    to={jump.href}
                    className="inline-flex items-center px-4 py-2 min-h-[44px] rounded-full bg-white hover:bg-[#F2EDE2] border border-[#E6E0D4] font-mono text-xs uppercase tracking-[0.16em] text-[#161513] transition-colors"
                  >
                    {jump.label}
                  </Link>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PILLAR 1 — BUILD (FLAGSHIP LARGEST BLOCK ON #F2EDE2) */}
      <section
        id="build"
        className="scroll-mt-28 bg-[#F2EDE2] border-b border-[#E6E0D4] py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-2.5">
                01 // FLAGSHIP PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-2">
                BUILD
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-[#161513]">
                Websites, apps and automation that do real work.
              </p>
            </div>

            <Link
              to="/contact?service=build"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Build Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6 md:gap-y-0">
            {BUILD_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="BUILD" card={card} />
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E6E0D4] flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="font-mono uppercase tracking-[0.14em] text-[#66615A]">
              Related work:
            </span>
            <Link
              to="/work/steelkhata-ai"
              className="font-semibold text-[#161513] hover:text-[#B54D28] underline underline-offset-4 transition-colors"
            >
              SteelKhata AI →
            </Link>
            <span className="text-[#66615A]" aria-hidden="true">
              ·
            </span>
            <Link
              to="/work/apex-arena-gym"
              className="font-semibold text-[#161513] hover:text-[#B54D28] underline underline-offset-4 transition-colors"
            >
              Apex Arena Gym →
            </Link>
          </div>
        </div>
      </section>

      {/* PILLAR 2 — BRAND (#FAF8F3) */}
      <section
        id="brand"
        className="scroll-mt-28 bg-[#FAF8F3] border-b border-[#E6E0D4] py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] block mb-2.5">
                02 // IDENTITY PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-2">
                BRAND
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-[#161513]">
                An identity people remember.
              </p>
            </div>

            <Link
              to="/contact?service=brand"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Brand Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-y-0">
            {BRAND_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="BRAND" card={card} />
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E6E0D4] flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="font-mono uppercase tracking-[0.14em] text-[#66615A]">
              Related work:
            </span>
            <Link
              to="/work"
              className="font-semibold text-[#161513] hover:text-[#B54D28] underline underline-offset-4 transition-colors"
            >
              See studio work →
            </Link>
          </div>
        </div>
      </section>

      {/* PILLAR 3 — GROW (#F2EDE2) */}
      <section
        id="grow"
        className="scroll-mt-28 bg-[#F2EDE2] border-b border-[#E6E0D4] py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] block mb-2.5">
                03 // CREATIVE PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-2">
                GROW
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-[#161513]">
                Creative built to earn attention.
              </p>
            </div>

            <Link
              to="/contact?service=grow"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Request a Creative Scope</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6 md:gap-y-0 mb-6">
            {GROW_CARDS.map((card) => (
              <SubgridServiceCard key={card.title} pillarLabel="GROW" card={card} />
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E0D4] px-6 py-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-sm font-medium text-[#161513]">
              GROW covers ad creative and visual production only—not ad account management or media
              buying.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-[#E6E0D4] flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <span className="font-mono uppercase tracking-[0.14em] text-[#66615A]">
              Related work:
            </span>
            <Link
              to="/work"
              className="font-semibold text-[#161513] hover:text-[#B54D28] underline underline-offset-4 transition-colors"
            >
              See studio work →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW SCOPING WORKS (#FAF8F3 CONTAINING OBSIDIAN GLASS CARD) */}
      <section className="bg-[#FAF8F3] py-16 md:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[24px] bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] p-8 sm:p-10 lg:p-12 shadow-[0_28px_70px_-20px_rgba(11,15,13,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.6),transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.32),transparent_70%)] blur-2xl"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block mb-2.5">
                  HOW SCOPING WORKS
                </span>
                <SplitHeadline as="h2" className="font-section-h2 text-[#FAF8F3]">
                  Custom scope.{' '}
                  <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                    Clear plan.
                  </span>
                </SplitHeadline>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-auto">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>

                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-[#FAF8F3] text-base font-semibold transition-colors"
                >
                  <span>See the Work</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {QUOTE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-6 space-y-3"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block">
                    STEP {step.num}
                  </span>
                  <p className="text-sm sm:text-base text-[#FAF8F3] leading-relaxed font-medium">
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
