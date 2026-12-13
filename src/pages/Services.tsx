import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

const BUILD_CARDS = [
  {
    code: '01',
    title: 'Websites',
    desc: 'Business sites, landing pages and online stores built to turn visits into enquiries and orders.',
    deliverables: [
      'Custom design',
      'Responsive build',
      'Speed and SEO setup',
      'CMS or manageable content',
      'Store setup where needed',
      'Launch and handover',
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
    desc: 'Repetitive work, handled automatically.',
    deliverables: [
      'WhatsApp enquiry and booking flows',
      'Lead capture',
      'Automated notifications',
      'Sheet / CRM connections',
      'AI-assisted replies',
    ],
  },
];

const BRAND_CARDS = [
  {
    code: '01',
    title: 'Branding & Logo',
    desc: 'Cohesive visual identities grounded in clean geometry, strict palette control, and enduring documentation.',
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
    desc: 'Cohesive campaign layouts built directly around your brand voice and visual hierarchy.',
    note: 'Creative delivery only; no account management.',
    deliverables: [
      'Content direction',
      'Posters and print creatives',
      'Post and story templates',
      'Monthly creative packs',
    ],
  },
];

const GROW_CARDS = [
  {
    code: '01',
    title: 'Social Media Ad Creatives',
    desc: 'Scroll-stopping ad creative visuals built to sharpen offer clarity and feed paid campaigns.',
    deliverables: [
      'Static and video ad creatives for Meta and Google',
      'Concepts and hook copy',
      'Multiple variations for testing',
      'Platform-ready sizes',
    ],
  },
  {
    code: '02',
    title: 'AI Product Visuals',
    desc: 'High-craft visual scenes tailored for digital commerce, social campaigns, and product launches.',
    deliverables: [
      'AI-generated product shots',
      'Lifestyle scenes',
      'Hand-refined finals',
      'Usage-ready files',
    ],
  },
];

const QUOTE_STEPS = [
  { num: '01', text: 'You send the brief and a budget range.' },
  { num: '02', text: 'We talk for 30 minutes.' },
  { num: '03', text: 'You receive a written scope, timeline and fixed price.' },
  { num: '04', text: '50% starts the work.' },
];

export function Services() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Services — Build, Brand & Grow | JUNXION DIGITAL STUDIO"
        description="Every project is custom-scoped and quoted after a short call. Explore Build (Websites, Apps, Automation), Brand (Logo & Creatives), and Grow (Ads & AI Visuals)."
      />

      {/* HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
                SERVICES
              </span>
            </FadeUp>

            <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-5">
              Three pillars. One person accountable for{' '}
              <span className="font-serif italic font-normal text-[#B54D28]">all of them.</span>
            </SplitHeadline>

            <FadeUp immediate delay={0.1}>
              <p className="font-body-fluid text-[#66615A] max-w-2xl mb-8">
                Every project is custom-scoped and quoted after a short call. Below is what each
                pillar covers and what you receive.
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
        className="scroll-mt-28 bg-[#F2EDE2] border-b border-[#E6E0D4] py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium block mb-2.5">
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
              <span>Get a Build Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BUILD_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-3">
                    BUILD · {card.code}
                  </span>
                  <h3 className="font-sans text-2xl font-bold text-[#161513] mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#66615A] leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E6E0D4]">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] font-medium block mb-3">
                    YOU GET
                  </span>
                  <ul className="space-y-2.5">
                    {card.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#161513]">
                        <Check
                          className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR 2 — BRAND (#FAF8F3) */}
      <section
        id="brand"
        className="scroll-mt-28 bg-[#FAF8F3] border-b border-[#E6E0D4] py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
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
              <span>Get a Brand Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-3">
                    BRAND · {card.code}
                  </span>
                  <h3 className="font-sans text-2xl font-bold text-[#161513] mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#66615A] leading-relaxed">{card.desc}</p>
                  {card.note && (
                    <p className="mt-3 font-mono text-xs text-[#B54D28] font-medium">
                      {card.note}
                    </p>
                  )}
                </div>

                <div className="pt-5 border-t border-[#E6E0D4]">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] font-medium block mb-3">
                    INCLUDES
                  </span>
                  <ul className="space-y-2.5">
                    {card.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#161513]">
                        <Check
                          className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PILLAR 3 — GROW (#F2EDE2) */}
      <section
        id="grow"
        className="scroll-mt-28 bg-[#F2EDE2] border-b border-[#E6E0D4] py-16 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
                03 // CREATIVE PILLAR
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-2">
                GROW
              </SplitHeadline>
              <p className="font-sans text-lg sm:text-xl font-medium text-[#161513]">
                Creative that earns attention.
              </p>
            </div>

            <Link
              to="/contact?service=grow"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Get a Growth Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {GROW_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-3">
                    GROW · {card.code}
                  </span>
                  <h3 className="font-sans text-2xl font-bold text-[#161513] mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#66615A] leading-relaxed">{card.desc}</p>
                </div>

                <div className="pt-5 border-t border-[#E6E0D4]">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] font-medium block mb-3">
                    INCLUDES
                  </span>
                  <ul className="space-y-2.5">
                    {card.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#161513]">
                        <Check
                          className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E0D4] px-6 py-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#B54D28] shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-sm font-medium text-[#161513]">
              GROW covers ad creative and visual production only—not ad account management or media
              buying.
            </p>
          </div>
        </div>
      </section>

      {/* HOW QUOTES WORK (#FAF8F3 BAND CONTAINING SOLID #0B0F0D DARK CARD) */}
      <section className="bg-[#FAF8F3] py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] p-8 sm:p-12 lg:p-14">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block mb-2.5">
                  HOW QUOTES WORK
                </span>
                <SplitHeadline as="h2" className="font-section-h2 text-[#FAF8F3]">
                  Custom scope.{' '}
                  <span className="font-serif italic font-normal text-[#D4B996]">Fixed quote.</span>
                </SplitHeadline>
              </div>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shrink-0 self-start lg:self-auto"
              >
                <span>Start a Project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {QUOTE_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-[#111614] border border-white/10 p-6 space-y-3"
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
