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
import { HeroLineRise, JUNXION_EASE, SpotlightCard, useReducedMotion } from '../components/MotionPrimitives';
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
    image: '/images/3d/service-custom-code.webp',
    icon: Code2,
  },
  {
    num: '02',
    badge: 'Easy Edit',
    title: 'WordPress Websites',
    description:
      'Clean, easy-to-manage business websites you can update anytime without touching code.',
    to: '/services/wordpress-websites',
    image: '/images/3d/service-wordpress.webp',
    icon: Globe,
  },
  {
    num: '03',
    badge: 'E-Commerce',
    title: 'Shopify Stores',
    description:
      'High-converting online storefronts built for mobile checkout, COD orders, and WhatsApp alerts.',
    to: '/services/shopify-stores',
    image: '/images/3d/service-shopify.webp',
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
    image: '/images/3d/service-ai-ugc.webp',
    icon: Sparkles,
  },
  {
    num: '06',
    badge: 'Identity',
    title: 'Branding & Logo Design',
    description:
      'Distinctive logos, complete brand systems, and social post kits ready for web and print.',
    to: '/services/branding-logo',
    image: '/images/3d/service-branding.webp',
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
    custom: { ok: true, text: 'Easy content editing included' },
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
    { icon: Code2, label: 'Custom Code', to: '/services/custom-websites', active: false },
    { icon: Globe, label: 'WordPress', to: '/services/wordpress-websites', active: false },
    { icon: ShoppingBag, label: 'Shopify', to: '/services/shopify-stores', active: false },
    { icon: Search, label: 'SEO Growth', to: '/services/seo-google-growth', active: true },
    { icon: Sparkles, label: 'AI UGC Ads', to: '/services/ai-ugc-ads', active: false },
    { icon: Palette, label: 'Branding', to: '/services/branding-logo', active: false },
  ];

  return (
    <div className="relative mx-auto flex h-[320px] w-full max-w-[460px] flex-col items-center justify-center sm:h-[390px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-electricLime/[0.16] blur-[95px]"
      />
      <div
        className="grid grid-cols-3 gap-4 sm:gap-5"
        style={{
          transform: 'perspective(1100px) rotateX(50deg) rotateZ(-34deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {tiles.map(({ icon: Icon, label, to, active }, idx) => (
          <Link
            key={label}
            to={to}
            aria-label={`Open ${label} service`}
            className="group relative block h-20 w-20 outline-none sm:h-[104px] sm:w-[104px]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Extruded 3D Shadow Floor */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl bg-black/70 blur-md transition-all duration-300 ease-out group-hover:translate-y-2 group-hover:bg-electricLime/35 group-hover:blur-lg"
              style={{ transform: 'translateZ(-16px)' }}
            />
            {/* Extruded 3D Side Thickness Plate */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-2xl border transition-all duration-300 ease-out ${
                active
                  ? 'border-electricLime/60 bg-[#2A3317]'
                  : 'border-white/10 bg-[#1B1E18] group-hover:border-electricLime/50 group-hover:bg-[#2A3317]'
              }`}
              style={{ transform: 'translateZ(-8px) translateY(5px)' }}
            />
            {/* Main Lifting 3D Top Face */}
            <motion.span
              animate={{ y: [0, idx % 2 === 0 ? -3 : 2, 0] }}
              transition={{ duration: 4 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className={`relative flex h-full w-full flex-col items-center justify-center gap-1 rounded-2xl border backdrop-blur-xl transition-all duration-300 ease-out group-hover:-translate-y-4 group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink group-hover:shadow-[0_24px_48px_-8px_rgba(215,243,106,0.55)] ${
                active
                  ? 'border-electricLime bg-gradient-to-br from-electricLime/30 via-[#222B14] to-[#11130D] text-electricLime shadow-[0_0_40px_rgba(215,243,106,0.38)]'
                  : 'border-white/20 bg-gradient-to-br from-white/[0.12] via-[#1B1E18] to-[#0D0E0B] text-pureWhite/85 shadow-[0_18px_36px_rgba(0,0,0,0.65)]'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.7} aria-hidden="true" />
              <span className="font-mono text-[8px] font-bold uppercase tracking-wider opacity-80 sm:text-[8.5px]">
                {label.split(' ')[0]}
              </span>
            </motion.span>
          </Link>
        ))}
      </div>
      <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-pureWhite/45">
        Hover or click any 3D block to explore
      </p>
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
        title="Web Development, Shopify, SEO, AI UGC Ads & Branding Services in Pakistan | JUNXION"
        description="Explore JUNXION's 6 focused services in Gujranwala, Pakistan: custom-coded websites, WordPress, Shopify stores, Google SEO, AI UGC video ads, and logo design."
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
                    Our Services · Clear Scope
                  </span>
                </div>

                <h1
                  className="mt-5 font-display font-bold tracking-[-0.038em] text-pureWhite"
                  style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.5rem)', lineHeight: 1.02 }}
                >
                  <HeroLineRise>6 focus areas built to</HeroLineRise>
                  <HeroLineRise delay={0.08}>
                    <span className="font-serif font-normal italic text-electricLime">
                      bring you customers.
                    </span>
                  </HeroLineRise>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-pureWhite/74 sm:text-lg">
                  Websites, online stores, Google SEO, video ads, and brand design — each scoped
                  clearly with a fixed written quote and direct WhatsApp support.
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
                    { value: '5–21d', label: 'Typical timeline' },
                    { value: '24h', label: 'Direct reply' },
                  ].map((item) => (
                    <div key={item.label} className="py-1">
                      <p className="font-display text-xl font-bold leading-none text-pureWhite sm:text-2xl tabular-nums">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[11px] text-pureWhite/60">{item.label}</p>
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
                  Choose the service you need
                </h2>
              </div>
              <span className="hidden font-mono text-[11px] tracking-[0.16em] text-pureWhite/40 sm:inline">
                {COORDINATES_LABEL}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {HUB_SERVICES.map(({ num, badge, title, description, to, image, isSeoVisual, icon: Icon }, idx) => (
                <SpotlightCard
                  key={num}
                  delay={idx * 0.05}
                  className="group rounded-[26px] border border-white/12 bg-white/[0.035] backdrop-blur-xl hover:border-electricLime/65"
                >
                <Link
                  to={to}
                  className="relative flex h-full flex-col justify-between p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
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
                        alt={`${title} 3D illustration`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : isSeoVisual ? (
                      <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-electricLime/45 bg-gradient-to-br from-electricLime/25 via-[#1C2117] to-black shadow-[0_0_32px_rgba(215,243,106,0.28)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-12 w-12 text-electricLime" strokeWidth={1.7} aria-hidden="true" />
                      </div>
                    ) : null}
                  </div>
                </Link>
                </SpotlightCard>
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
            <p className="mt-3 text-sm text-ink/70">
              Still weighing options?{' '}
              <Link
                to="/guides/custom-code-vs-wordpress-vs-shopify"
                className="font-semibold text-ink underline decoration-borderNeutral underline-offset-4 transition-colors hover:decoration-ink"
              >
                Read our plain-English comparison guide →
              </Link>
            </p>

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
