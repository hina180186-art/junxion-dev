import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Globe,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { ElasticAnchor } from '../ui/ElasticButton';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';
import { getWhatsappUrl } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

interface ServiceOption {
  num: string;
  id: 'websites' | 'shopify' | 'automation' | 'growth';
  title: string;
  shortTitle: string;
  subtitle: string;
  timeline: string;
  outcome: string;
  deliverables: string[];
  whatsappPrefill: string;
  disclaimer?: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    num: '01',
    id: 'websites',
    title: 'Business Websites',
    shortTitle: 'Websites',
    subtitle: 'WordPress & Custom Code',
    timeline: '1–2 Weeks',
    outcome: 'Fast, clear websites built so visitors understand your offer and contact you in one tap.',
    deliverables: [
      'WordPress or React / TypeScript build',
      'Mobile-first layouts verified on every screen',
      'WhatsApp & enquiry forms wired cleanly',
      'On-page SEO & domain launch handover',
    ],
    whatsappPrefill: 'Hi JUNXION, please share a quote and timeline for a Business Website.',
  },
  {
    num: '02',
    id: 'shopify',
    title: 'Shopify & Online Stores',
    shortTitle: 'Shopify',
    subtitle: 'Fast Mobile E-Commerce',
    timeline: '2–3 Weeks',
    outcome: 'High-converting online stores with smooth product browsing, quick cart, and easy order tracking.',
    deliverables: [
      'Custom storefront theme & collection layout',
      'Mobile-first cart & WhatsApp order alerts',
      'Payment & delivery rules configured cleanly',
      'Owner walkthrough so updates stay simple',
    ],
    whatsappPrefill: 'Hi JUNXION, please share a quote and timeline for a Shopify or Online Store.',
  },
  {
    num: '03',
    id: 'automation',
    title: 'AI WhatsApp Bots & Web Apps',
    shortTitle: 'Bots & Apps',
    subtitle: '24/7 Automated Leads',
    timeline: '2–4 Weeks',
    outcome: 'Automated replies, slot booking, and custom dashboards that keep working while you sleep.',
    deliverables: [
      '24/7 WhatsApp FAQ, menu & booking flows',
      'Custom React web apps & client portals',
      'Lead routing straight into your chat or sheet',
      'Clean documentation & full account ownership',
    ],
    whatsappPrefill: 'Hi JUNXION, please share a quote for an AI WhatsApp Bot or Custom Web App.',
  },
  {
    num: '04',
    id: 'growth',
    title: 'Branding, SEO & AI UGC Ads',
    shortTitle: 'Brand & SEO',
    subtitle: 'Logos, Ranking & Ad Creatives',
    timeline: '1–2 Weeks',
    outcome: 'Sharp identity kits, Google-ready technical SEO, and scroll-stopping ad visuals ready to launch.',
    deliverables: [
      'Logo mark, color palette & social kit',
      'Technical SEO, metadata & XML sitemap',
      'AI product visuals & UGC-style ad creatives',
      'Ready-to-post formats for Meta & Google',
    ],
    disclaimer: 'Creative & technical foundations — no ad account buying',
    whatsappPrefill: 'Hi JUNXION, please share a quote for Branding, SEO, or AI UGC Ad Creatives.',
  },
];

function ServiceMiniVisual({ id }: { id: ServiceOption['id'] }) {
  if (id === 'websites') {
    return (
      <div className="rounded-2xl border border-white/15 bg-ink/85 p-4 shadow-floating">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-electricLime" />
          </div>
          <Globe className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
        </div>
        <div className="mt-3 space-y-2.5">
          <div className="h-4 w-3/4 rounded bg-pureWhite/85" />
          <div className="h-2.5 w-full rounded bg-white/20" />
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-12 rounded-xl border border-white/10 bg-white/[0.06]" />
            <div className="h-12 rounded-xl border border-electricLime/35 bg-electricLime/15" />
            <div className="h-12 rounded-xl border border-white/10 bg-white/[0.06]" />
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="h-7 w-28 rounded-full bg-electricLime" />
            <span className="font-mono text-[10px] text-electricLime">100% Mobile</span>
          </div>
        </div>
      </div>
    );
  }
  if (id === 'shopify') {
    return (
      <div className="rounded-2xl border border-white/15 bg-ink/85 p-4 shadow-floating">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            Storefront UI
          </span>
          <ShoppingBag className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
            <div className="h-14 rounded-lg bg-gradient-to-br from-electricLime/30 to-white/[0.04]" />
            <div className="mt-2 h-2 w-14 rounded bg-pureWhite/70" />
          </div>
          <div className="rounded-xl border border-electricLime/35 bg-white/[0.06] p-2.5">
            <div className="h-14 rounded-lg bg-gradient-to-br from-white/15 to-electricLime/25" />
            <div className="mt-2 h-2 w-12 rounded bg-pureWhite/70" />
          </div>
        </div>
        <div className="mt-3 flex h-8 items-center justify-center rounded-full bg-electricLime text-xs font-bold text-ink">
          Fast Checkout Ready
        </div>
      </div>
    );
  }
  if (id === 'automation') {
    return (
      <div className="rounded-2xl border border-white/15 bg-ink/85 p-4 shadow-floating space-y-2.5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
            24/7 Bot Flow
          </span>
          <Bot className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
        </div>
        <div className="ml-auto max-w-[82%] rounded-xl rounded-tr-sm bg-white/[0.1] px-3 py-2 text-[11px] text-pureWhite/90">
          Do you offer home delivery?
        </div>
        <div className="max-w-[90%] rounded-xl rounded-tl-sm border border-electricLime/40 bg-electricLime/15 px-3 py-2 text-[11px] text-pureWhite">
          Yes — nationwide shipping. Reply with your city to confirm charges.
        </div>
        <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-electricLime/85">
          <span>Auto-routed</span>
          <span>~3s reply</span>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-white/15 bg-ink/85 p-4 shadow-floating space-y-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
          Brand &amp; Growth Kit
        </span>
        <Sparkles className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="flex h-14 items-center justify-center rounded-xl bg-electricLime font-display text-lg font-bold text-ink">
          Aa
        </div>
        <div className="h-14 rounded-xl border border-white/10 bg-softGraphite" />
        <div className="h-14 rounded-xl border border-white/10 bg-warmCanvas" />
      </div>
      <div className="flex items-center justify-between rounded-xl border border-electricLime/35 bg-electricLime/12 px-3 py-2 font-mono text-[10px] font-semibold text-electricLime">
        <span>Schema &amp; Sitemap</span>
        <span>Ready</span>
      </div>
    </div>
  );
}

export function ServiceSwitcherSection() {
  const [activeId, setActiveId] = useState<ServiceOption['id']>('shopify');
  const reducedMotion = useReducedMotion();

  const current = SERVICE_OPTIONS.find((s) => s.id === activeId) ?? SERVICE_OPTIONS[0];
  const whatsappHref = getWhatsappUrl(current.whatsappPrefill) ?? '/contact';

  return (
    <section
      id="services-switcher"
      aria-labelledby="services-switcher-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-ink py-14 text-pureWhite sm:py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-electricLime/[0.11] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
            — Services
          </p>
          <h2
            id="services-switcher-heading"
            className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
          >
            Pick what your business needs.
          </h2>
        </div>

        {/* Mobile/Tablet Compact Tab Pill Row (< lg) */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-7 flex gap-2 overflow-x-auto pb-2 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICE_OPTIONS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-electricLime bg-electricLime text-ink'
                    : 'border-white/15 bg-white/[0.05] text-pureWhite/85 hover:border-electricLime/50'
                }`}
              >
                <span className="font-mono text-[11px]">{item.num}</span>
                <span>{item.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
          {/* Desktop Left Column: 4 Interactive Glass Buttons */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:gap-3">
            {SERVICE_OPTIONS.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={active}
                  className={`group relative flex min-h-[82px] w-full items-center justify-between gap-4 overflow-hidden rounded-[22px] border p-5 text-left backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                    active
                      ? 'border-electricLime/55 bg-white/[0.08] shadow-[0_0_32px_-10px_rgba(215,243,106,0.28)]'
                      : 'border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="service-switcher-bar"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-electricLime shadow-[0_0_14px_rgba(215,243,106,0.9)]"
                    />
                  )}
                  <div className="flex items-start gap-3.5 pl-1.5">
                    <span
                      className={`mt-0.5 font-mono text-xs font-bold tabular-nums ${
                        active ? 'text-electricLime' : 'text-pureWhite/50'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span
                        className={`block font-display text-lg font-bold tracking-tight ${
                          active ? 'text-pureWhite' : 'text-pureWhite/85'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-pureWhite/60">{item.subtitle}</span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      active
                        ? 'translate-x-1 text-electricLime'
                        : 'text-pureWhite/40 group-hover:translate-x-0.5 group-hover:text-pureWhite'
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Morphing Frosted-Glass Stage with Electric Lime Shade */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-electricLime/35 bg-white/[0.05] p-5 backdrop-blur-2xl shadow-[0_24px_70px_-24px_rgba(215,243,106,0.22)] sm:rounded-[30px] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-electricLime/20 blur-3xl"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.24, ease: JUNXION_EASE }}
                  className="relative grid h-full grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-7 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/45 bg-electricLime/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-electricLime">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {current.timeline}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-pureWhite/55">
                          {current.num} · {current.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-pureWhite sm:text-3xl">
                        {current.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-pureWhite/80 sm:text-[15px]">
                        {current.outcome}
                      </p>
                    </div>

                    <ul className="space-y-2.5">
                      {current.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-pureWhite/90">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electricLime/20 text-electricLime border border-electricLime/40">
                            <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    {current.disclaimer && (
                      <p className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-pureWhite/70">
                        {current.disclaimer}
                      </p>
                    )}

                    <div className="pt-1">
                      <ElasticAnchor
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        tone="lime"
                        size="md"
                        className="w-full sm:w-auto"
                        onClick={() =>
                          trackEvent('cta_whatsapp', {
                            location: 'service_switcher',
                            service: current.id,
                          })
                        }
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        <span>Ask Price on WhatsApp</span>
                        <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      </ElasticAnchor>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <ServiceMiniVisual id={current.id} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
