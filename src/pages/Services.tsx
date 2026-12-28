import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  MessageCircle,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
import {
  COORDINATES_LABEL,
  ServiceCrosshairs,
  ServiceFaqSection,
  ServiceLimeCtaBand,
  ServiceTimelineSection,
} from '../components/services/ServicePageParts';
import { getWhatsappUrl } from '../config/site';
import { trackEvent } from '../lib/analytics';

interface HubServiceCard {
  num: string;
  badge: string;
  title: string;
  description: string;
  to: string;
  image?: string;
  isSeoVisual?: boolean;
  icon: typeof Code2;
}

const HUB_SERVICES: HubServiceCard[] = [
  {
    num: '01',
    badge: 'Fastest',
    title: 'Custom-Coded Websites',
    description:
      'Fast, tailored React & TypeScript sites built from scratch for speed, clarity, and Google visibility.',
    to: '/services/custom-websites',
    image: '/images/3d/service-custom-code.png',
    icon: Code2,
  },
  {
    num: '02',
    badge: 'Easy Edit',
    title: 'WordPress Websites',
    description:
      'Clean, easy-to-manage business websites you can update anytime without touching code.',
    to: '/services/wordpress-websites',
    image: '/images/3d/service-wordpress.png',
    icon: Globe,
  },
  {
    num: '03',
    badge: 'E-Commerce',
    title: 'Shopify Stores',
    description:
      'High-converting online storefronts built for mobile checkout, COD orders, and WhatsApp alerts.',
    to: '/services/shopify-stores',
    image: '/images/3d/service-shopify.png',
    icon: ShoppingBag,
  },
  {
    num: '04',
    badge: 'Search',
    title: 'SEO & Google Growth',
    description:
      'Local Maps visibility, clean technical SEO, and intent-led pages that bring organic buyers.',
    to: '/services/seo-google-growth',
    isSeoVisual: true,
    icon: Search,
  },
  {
    num: '05',
    badge: 'Video',
    title: 'AI UGC Video Ads',
    description:
      'Scroll-stopping short-form video ads crafted for TikTok, Instagram Reels, and Meta campaigns.',
    to: '/services/ai-ugc-ads',
    image: '/images/3d/service-ai-ugc.png',
    icon: Sparkles,
  },
  {
    num: '06',
    badge: 'Identity',
    title: 'Branding & Logo Design',
    description:
      'Distinctive logos, complete brand systems, and social post kits ready for web and print.',
    to: '/services/branding-logo',
    image: '/images/3d/service-branding.png',
    icon: Palette,
  },
];

const COMPARISON_ROWS = [
  {
    metric: 'Speed',
    custom: { ok: true, text: 'Fastest possible' },
    wordpress: { ok: true, text: 'Good (clean blocks)' },
    shopify: { ok: true, text: 'Very fast hosted' },
  },
  {
    metric: 'Editability',
    custom: { ok: false, text: 'Updates via studio' },
    wordpress: { ok: true, text: 'Edit pages easily' },
    shopify: { ok: true, text: 'Easy product admin' },
  },
  {
    metric: 'Setup Cost',
    custom: { ok: true, text: 'Custom quoted' },
    wordpress: { ok: true, text: 'Balanced budget' },
    shopify: { ok: true, text: 'Store + plan fee' },
  },
  {
    metric: 'Maintenance',
    custom: { ok: true, text: 'Near zero upkeep' },
    wordpress: { ok: true, text: 'Routine updates' },
    shopify: { ok: true, text: 'Platform managed' },
  },
  {
    metric: 'Best For',
    custom: { ok: true, text: 'Flagship & custom apps' },
    wordpress: { ok: true, text: 'Blogs & service sites' },
    shopify: { ok: true, text: 'Online product stores' },
  },
];

const DELIVERY_STEPS = [
  {
    num: '01',
    title: 'Fixed written quote',
    description: 'Clear scope, deliverables, and fixed price locked in writing before we start.',
  },
  {
    num: '02',
    title: 'Visual preview',
    description: 'Mobile and desktop design direction approved together before full build.',
  },
  {
    num: '03',
    title: 'Mobile-first build',
    description: 'Clean, responsive development tested thoroughly across phone and desktop.',
  },
  {
    num: '04',
    title: 'WhatsApp & handover',
    description: 'WhatsApp flows connected plus full code, domain, and login ownership.',
  },
];

const HUB_FAQS = [
  {
    q: 'How long does a website take?',
    a: 'Most business websites and landing pages take 1–3 weeks depending on pages and content readiness. Custom apps and larger Shopify catalogs are scheduled clearly in your written quote.',
  },
  {
    q: 'Do I really own 100% of the code?',
    a: 'Yes. Upon final delivery, your domain, hosting, source code, and store accounts are transferred cleanly into your name with zero lock-in.',
  },
  {
    q: 'Can you combine Shopify with SEO?',
    a: 'Absolutely. We routinely pair Shopify stores or custom websites with technical SEO, product metadata, and Google Search Console setup so buyers can discover you organically.',
  },
  {
    q: 'What are the payment terms?',
    a: 'Every project starts with a fixed written quote and a straightforward milestone schedule agreed upfront before design begins — zero hidden retainers.',
  },
];

const SERVICES_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://junxion.dev/services' },
  ],
};

function IsometricServiceHubGraphic() {
  const tiles = [
    { icon: Code2, active: false },
    { icon: Globe, active: false },
    { icon: ShoppingBag, active: false },
    { icon: Search, active: true },
    { icon: Sparkles, active: false },
    { icon: Palette, active: false },
  ];

  return (
    <div className="relative mx-auto flex h-[300px] w-full max-w-[440px] items-center justify-center sm:h-[360px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-electricLime/[0.16] blur-[90px]"
      />
      <div
        className="grid grid-cols-3 gap-3 sm:gap-4"
        style={{ transform: 'perspective(900px) rotateX(48deg) rotateZ(-36deg)' }}
      >
        {tiles.map(({ icon: Icon, active }, i) => (
          <div
            key={i}
            className={`flex h-20 w-20 items-center justify-center rounded-2xl border backdrop-blur-xl transition-transform duration-300 sm:h-24 sm:w-24 ${
              active
                ? 'border-electricLime bg-electricLime/25 text-electricLime shadow-[0_0_40px_rgba(215,243,106,0.45)]'
                : 'border-white/15 bg-white/[0.06] text-pureWhite/80 shadow-[0_20px_40px_rgba(0,0,0,0.5)]'
            }`}
          >
            <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.6} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  const reducedMotion = useReducedMotion();
  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, I would like to discuss your services and get a quote.') ??
    '/contact';

  return (
    <>
      <SeoHead
        title="Services | JUNXION Digital Studio"
        description="Explore our 6 focused services: custom-coded websites, WordPress, Shopify stores, SEO & Google growth, AI UGC ads, and logo design."
        canonicalPath="/services"
        jsonLd={SERVICES_SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        {/* 1. HERO */}
        <section className="relative overflow-hidden bg-ink pb-14 pt-10 text-pureWhite sm:pb-20 sm:pt-14">
          <div
            aria-hidden="true"
            className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
          />
          <ServiceCrosshairs />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex justify-end">
              <span className="hidden font-mono text-[11px] tracking-[0.16em] text-pureWhite/40 sm:inline">
                {COORDINATES_LABEL}
              </span>
            </div>

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: JUNXION_EASE }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-xl">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.9)]"
                  />
                  <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-pureWhite/90">
                    Our Services · Clear Scope · Zero Fluff
                  </span>
                </div>

                <h1
                  className="mt-5 font-display font-bold tracking-[-0.038em] text-pureWhite"
                  style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.5rem)', lineHeight: 1.02 }}
                >
                  6 focus areas built to{' '}
                  <span className="font-serif font-normal italic text-electricLime">
                    bring you customers.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-pureWhite/74 sm:text-lg">
                  From custom-coded websites and Shopify stores to SEO and video ads — every
                  service is scoped clearly upfront with direct WhatsApp support.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('cta_whatsapp', { location: 'services_hub_hero' })}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-bold text-ink shadow-[0_0_28px_rgba(215,243,106,0.28)] transition-colors hover:bg-pureWhite"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Talk on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
                  >
                    <span>Scope a project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/12 pt-6 sm:max-w-md">
                  {[
                    { value: '100%', label: 'Code ownership' },
                    { value: 'Fixed', label: 'Written quotes' },
                    { value: '24h', label: 'Direct reply' },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-pureWhite/55">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="lg:col-span-6">
                <IsometricServiceHubGraphic />
              </div>
            </div>
          </div>
        </section>

        {/* 2. 6 SERVICES BENTO GRID */}
        <section className="relative border-t border-white/[0.07] bg-ink py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
                  — What we build
                </p>
                <h2
                  className="mt-2 font-display font-bold tracking-[-0.03em] text-pureWhite"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1.08 }}
                >
                  6 Services Bento Grid
                </h2>
              </div>
              <span className="hidden font-mono text-[11px] tracking-[0.16em] text-pureWhite/40 sm:inline">
                {COORDINATES_LABEL}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {HUB_SERVICES.map(({ num, badge, title, description, to, image, isSeoVisual, icon: Icon }) => (
                <Link
                  key={num}
                  to={to}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.035] p-6 backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-electricLime/65 hover:shadow-[0_0_38px_-10px_rgba(215,243,106,0.25)] sm:flex-row sm:items-center sm:gap-6 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-electricLime/0 blur-3xl transition-colors duration-300 group-hover:bg-electricLime/20"
                  />

                  <div className="relative z-10 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-pureWhite/50">{num}</span>
                        <span className="rounded-full border border-electricLime/35 bg-electricLime/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-electricLime">
                          {badge}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-pureWhite group-hover:text-electricLime">
                        {title}
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-pureWhite/66">
                        {description}
                      </p>
                    </div>

                    <span className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-bold text-pureWhite transition-colors group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink">
                      <span>Explore Service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 flex h-32 w-32 shrink-0 items-center justify-center self-end sm:mt-0 sm:h-36 sm:w-36 sm:self-center">
                    {image ? (
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : isSeoVisual ? (
                      <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-electricLime/45 bg-gradient-to-br from-electricLime/25 via-[#1C2117] to-black shadow-[0_0_32px_rgba(215,243,106,0.28)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-12 w-12 text-electricLime" strokeWidth={1.7} aria-hidden="true" />
                      </div>
                    ) : null}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3. PLATFORM COMPARISON MATRIX (WARM CREAM) */}
        <section className="relative bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/55">
              — Comparison
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1.08 }}
            >
              Which platform fits your business?
            </h2>

            <div className="mt-10 overflow-x-auto rounded-[28px] border border-white/10 bg-ink text-pureWhite shadow-[0_32px_70px_-28px_rgba(20,21,18,0.45)]">
              <table className="w-full min-w-[660px] text-left">
                <thead>
                  <tr className="border-b border-white/12">
                    <th className="px-6 py-5 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/45">
                      Factor
                    </th>
                    <th className="px-6 py-5">
                      <span className="font-display text-base font-bold text-pureWhite">
                        &lt;/&gt; Custom Code
                      </span>
                      <span className="ml-2 rounded-full bg-electricLime px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
                        FASTEST
                      </span>
                    </th>
                    <th className="px-6 py-5 font-display text-base font-bold text-pureWhite">
                      WordPress
                    </th>
                    <th className="px-6 py-5 font-display text-base font-bold text-pureWhite">
                      Shopify
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08] text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric}>
                      <td className="px-6 py-4 font-semibold text-pureWhite/90">{row.metric}</td>
                      {[row.custom, row.wordpress, row.shopify].map((cell, idx) => (
                        <td key={idx} className="px-6 py-4 text-pureWhite/76">
                          <span className="inline-flex items-center gap-2">
                            {cell.ok ? (
                              <Check
                                className="h-4 w-4 shrink-0 text-electricLime"
                                strokeWidth={2.4}
                                aria-hidden="true"
                              />
                            ) : (
                              <X
                                className="h-4 w-4 shrink-0 text-pureWhite/35"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            )}
                            <span>{cell.text}</span>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. HOW WE DELIVER */}
        <ServiceTimelineSection
          eyebrow="How we work"
          heading="How We Deliver"
          subtext="One clear path from message to launched website or store."
          steps={DELIVERY_STEPS}
        />

        {/* 5. FAQ */}
        <ServiceFaqSection
          heading="FAQ"
          subtext="Short answers about pricing, platforms, ownership, and timelines."
          items={HUB_FAQS}
        />

        {/* 6. LIME CTA BAND */}
        <ServiceLimeCtaBand
          heading="Ready to build something"
          italicWord="customers trust?"
          subtext="Tell us what you need in 30 seconds. We reply within 24 hours with a clear fixed price and honest recommendation — in writing."
          whatsappMessage="Hi JUNXION, I'd like help picking the right service for my business."
        />
      </main>
    </>
  );
}
