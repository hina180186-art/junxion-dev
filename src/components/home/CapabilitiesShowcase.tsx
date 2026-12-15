import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  MessageSquare,
  Palette,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { JUNXION_EASE, Reveal, TextReveal, useReducedMotion } from '../MotionPrimitives';

interface CapabilityItem {
  id: string;
  num: string;
  title: string;
  pillar: 'BUILD' | 'BRAND' | 'GROW';
  tagline: string;
  description: string;
  deliverables: string[];
  linkTo: string;
  ctaLabel: string;
  icon: typeof Globe;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'websites',
    num: '01',
    title: 'Websites',
    pillar: 'BUILD',
    tagline: 'Fast, custom-coded storefronts & company sites.',
    description:
      'Custom-designed and engineered websites structured around clear messaging, mobile usability, and fast page loads so visitors know what you do and how to reach you.',
    deliverables: ['Custom Design & Code', 'Mobile-First Layout', 'Speed Optimization', 'Lead Forms'],
    linkTo: '/services#build',
    ctaLabel: 'Explore Websites',
    icon: Globe,
  },
  {
    id: 'apps',
    num: '02',
    title: 'Apps & Platforms',
    pillar: 'BUILD',
    tagline: 'Booking systems, portals, and internal tools.',
    description:
      'Custom web applications, client dashboards, and operational tools built to replace messy spreadsheets and manual coordination with one dependable interface.',
    deliverables: ['Web Applications', 'Client Portals', 'Booking Flows', 'Role-Based Dashboards'],
    linkTo: '/services#build',
    ctaLabel: 'Explore Apps',
    icon: Smartphone,
  },
  {
    id: 'seo',
    num: '03',
    title: 'SEO Systems',
    pillar: 'GROW',
    tagline: 'Structured to be found when buyers search.',
    description:
      'Clean semantic markup, metadata architecture, local search structure, and fast technical performance that help qualified customers discover your business organically.',
    deliverables: ['Technical SEO', 'Schema Markup', 'Local Search Setup', 'Content Structure'],
    linkTo: '/services#grow',
    ctaLabel: 'Explore SEO',
    icon: Search,
  },
  {
    id: 'ai-ads',
    num: '04',
    title: 'AI Ads & Visuals',
    pillar: 'GROW',
    tagline: 'Product visuals and ad creative built for clicks.',
    description:
      'Targeted ad creative variations, product scenes, and clean visual hooks designed to test multiple angles quickly without waiting weeks on traditional shoots.',
    deliverables: ['AI Product Visuals', 'Ad Variations', 'Social Formats', 'Visual Hooks'],
    linkTo: '/services#grow',
    ctaLabel: 'Explore AI Ads',
    icon: Sparkles,
  },
  {
    id: 'branding',
    num: '05',
    title: 'Branding & Identity',
    pillar: 'BRAND',
    tagline: 'Typography, marks, and guidelines that stand apart.',
    description:
      'Clear visual systems covering logo marks, color tokens, typography rules, and social or print assets so every customer touchpoint looks unified and intentional.',
    deliverables: ['Logo & Wordmark', 'Brand Guidelines', 'Color & Type Tokens', 'Social & Print Kits'],
    linkTo: '/services#brand',
    ctaLabel: 'Explore Branding',
    icon: Palette,
  },
  {
    id: 'whatsapp',
    num: '06',
    title: 'WhatsApp Automation',
    pillar: 'BUILD',
    tagline: 'Instant replies, qualification, and routing 24/7.',
    description:
      'Automated WhatsApp intake workflows that answer common questions, qualify inquiries, capture project details, and schedule calls straight into your calendar.',
    deliverables: ['Instant Replies', 'Lead Qualification', 'Booking Routing', 'CRM Sync'],
    linkTo: '/services#build',
    ctaLabel: 'Explore Automation',
    icon: MessageSquare,
  },
];

function CapabilityVisual({ activeId }: { activeId: string }) {
  switch (activeId) {
    case 'websites':
      return (
        <div className="rounded-2xl border border-[#E6E0D4] bg-[#FAF8F3] p-4 shadow-inner">
          <div className="mb-3 flex items-center justify-between border-b border-[#E6E0D4] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B54D28]/60" />
              <span className="h-2 w-2 rounded-full bg-[#D4B996]" />
              <span className="h-2 w-2 rounded-full bg-[#123C2D]/50" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66615A]">
              Sample layout
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EC] px-2.5 py-0.5 font-mono text-[10px] text-[#123C2D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123C2D]" />
                LIVE PREVIEW
              </div>
              <div className="h-4 w-11/12 rounded bg-[#161513]/85" />
              <div className="h-4 w-3/4 rounded bg-[#B54D28]/80" />
              <div className="space-y-1.5 pt-1">
                <div className="h-2 w-full rounded bg-[#66615A]/25" />
                <div className="h-2 w-5/6 rounded bg-[#66615A]/20" />
              </div>
              <div className="flex gap-2 pt-2">
                <span className="rounded-full bg-[#B54D28] px-3 py-1 text-[10px] font-semibold text-white">
                  Book Call →
                </span>
                <span className="rounded-full border border-[#E6E0D4] bg-white px-3 py-1 text-[10px] font-medium text-[#161513]">
                  Services
                </span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#66615A]">MOBILE READY</span>
                <span className="h-2 w-2 rounded-full bg-[#123C2D]" />
              </div>
              <div className="my-2 h-14 rounded-lg bg-[#F2EDE2]" />
              <div className="flex items-center justify-between text-[10px] font-medium text-[#161513]">
                <span>Clean Code</span>
                <span className="font-mono text-[#123C2D]">OK</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'apps':
      return (
        <div className="rounded-2xl border border-white/10 bg-[#0B0F0D] p-4 text-[#FAF8F3]">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4B996]">
              OPERATIONS PORTAL · SAMPLE UI
            </span>
            <span className="rounded-full bg-[#123C2D]/60 px-2 py-0.5 font-mono text-[10px] text-[#E6F0EC]">
              SYNCED
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'Active Slots', val: '18' },
              { label: 'Queue Today', val: '06' },
              { label: 'Team Online', val: '04' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
              >
                <div className="font-mono text-[10px] text-[#A3ABA7]">{stat.label}</div>
                <div className="mt-1 text-base font-bold text-[#FAF8F3]">{stat.val}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2">
            {[
              { title: 'New booking intake #204', tag: 'Confirmed' },
              { title: 'Invoice & receipt export', tag: 'Automated' },
            ].map((row) => (
              <div
                key={row.title}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
              >
                <span className="text-[#FAF8F3]/90">{row.title}</span>
                <span className="font-mono text-[10px] text-[#D4B996]">{row.tag}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'seo':
      return (
        <div className="rounded-2xl border border-[#E6E0D4] bg-[#FAF8F3] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-full border border-[#E6E0D4] bg-white px-3 py-1 text-[11px] text-[#66615A]">
              <Search className="h-3 w-3 text-[#9A3F1F]" />
              <span>local clinic booking near me</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66615A]">
              Sample structure
            </span>
          </div>
          <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[#123C2D] break-all">
                https://yourdomain.com/book
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0EC] px-2 py-0.5 font-mono text-[10px] text-[#123C2D] shrink-0">
                <TrendingUp className="h-2.5 w-2.5" /> Schema Valid
              </span>
            </div>
            <div className="mt-1.5 text-sm font-bold text-[#161513]">
              Clear Service Title &amp; Location Metadata
            </div>
            <div className="mt-1 text-xs leading-relaxed text-[#66615A]">
              Structured headings, clean URL hierarchy, fast semantic HTML, and verified local
              profile signals.
            </div>
          </div>
        </div>
      );

    case 'ai-ads':
      return (
        <div className="rounded-2xl border border-[#E6E0D4] bg-[#FAF8F3] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A3F1F]">
              CREATIVE TESTING MATRIX · SAMPLE
            </span>
            <span className="rounded-full border border-[#E6E0D4] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#66615A]">
              3 Variants
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {['Angle A · Hero', 'Angle B · Detail', 'Angle C · Story'].map((label, i) => (
              <div
                key={label}
                className={`rounded-xl border p-2.5 ${
                  i === 0
                    ? 'border-[#B54D28]/50 bg-white shadow-sm'
                    : 'border-[#E6E0D4] bg-white/70'
                }`}
              >
                <div
                  className={`h-14 rounded-lg ${
                    i === 0
                      ? 'bg-gradient-to-br from-[#0B0F0D] via-[#123C2D] to-[#B54D28]/70'
                      : 'bg-[#F2EDE2]'
                  }`}
                />
                <div className="mt-2 font-mono text-[10px] font-medium text-[#161513]">{label}</div>
                <div className="mt-0.5 text-[10px] text-[#66615A]">
                  {i === 0 ? '4:5 + 9:16' : 'Ad ready'}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'branding':
      return (
        <div className="rounded-2xl border border-[#E6E0D4] bg-[#FAF8F3] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66615A]">
              IDENTITY SYSTEM TOKENS
            </span>
            <span className="font-mono text-[10px] text-[#9A3F1F]">v1.0 SPEC</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-3 sm:col-span-5">
              <span className="font-mono text-[10px] text-[#66615A]">TYPE PAIRING</span>
              <div className="mt-1.5">
                <div className="text-lg font-extrabold tracking-tight text-[#161513]">Aa Bb</div>
                <div className="font-serif text-sm italic text-[#9A3F1F]">Editorial serif</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#E6E0D4] bg-white p-3 sm:col-span-7">
              {[
                { name: 'Obsidian', hex: '#0B0F0D', bg: 'bg-[#0B0F0D]' },
                { name: 'Terracotta', hex: '#B54D28', bg: 'bg-[#B54D28]' },
                { name: 'Emerald', hex: '#123C2D', bg: 'bg-[#123C2D]' },
                { name: 'Ivory', hex: '#FAF8F3', bg: 'bg-[#FAF8F3] border border-[#E6E0D4]' },
              ].map((sw) => (
                <div key={sw.name} className="flex items-center gap-2">
                  <span className={`h-5 w-5 shrink-0 rounded-md ${sw.bg}`} />
                  <div className="min-w-0">
                    <div className="truncate text-[10px] font-semibold text-[#161513]">
                      {sw.name}
                    </div>
                    <div className="font-mono text-[9px] text-[#66615A]">{sw.hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'whatsapp':
    default:
      return (
        <div className="rounded-2xl border border-white/10 bg-[#0B0F0D] p-4 text-[#FAF8F3]">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E6F0EC]">
                AUTOMATED INTAKE · SAMPLE
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#D4B996]">24/7 ACTIVE</span>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-white/10 px-3 py-2 text-[#FAF8F3]/90">
              Hi, I need a custom website and booking setup for our clinic.
            </div>
            <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#123C2D] px-3 py-2 text-[#FAF8F3]">
              Glad to help! Which timeline works best for launch, and would you like an intro call
              tomorrow?
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] text-[#D4B996]">
              <span>Lead qualified &amp; logged</span>
              <span>Calendar Ready →</span>
            </div>
          </div>
        </div>
      );
  }
}

export function CapabilitiesShowcase() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(CAPABILITIES[0].id);
  const reducedMotion = useReducedMotion();
  const active = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];
  const ActiveIcon = active.icon;

  const handleSelectCapability = (id: string) => {
    setActiveId(id);
    setMobileOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="capabilities"
      aria-label="Studio capabilities"
      className="relative overflow-x-clip border-y border-[#E6E0D4] bg-[#F2EDE2] py-20 md:py-28 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#9A3F1F]">
              01 // CAPABILITIES
            </p>
          </Reveal>
          <TextReveal as="h2" className="font-section-h2 mt-4 font-bold text-[#161513]">
            <span>Everything your business needs to get </span>
            <span className="font-serif font-normal italic text-[#9A3F1F] lg:whitespace-nowrap">
              found and chosen.
            </span>
          </TextReveal>
          <Reveal delay={0.1}>
            <p className="font-body-fluid mt-4 max-w-2xl text-[#66615A]">
              Explore all six core capabilities below. Every project is custom-scoped in writing so
              strategy, design, engineering, and automation fit together cleanly.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 6-Item Selector + Inline Mobile Accordion Panel */}
          <div className="space-y-3 lg:col-span-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              const isDesktopSelected = cap.id === active.id;
              const isMobileExpanded = mobileOpenId === cap.id;

              return (
                <div
                  key={cap.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                    isDesktopSelected || isMobileExpanded
                      ? 'border-[#161513]/20 bg-white shadow-[0_14px_34px_-12px_rgba(11,15,13,0.10)]'
                      : 'border-[#E6E0D4] bg-white/60 hover:border-[#B54D28]/35 hover:bg-white/90'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isMobileExpanded}
                    onMouseEnter={() => setActiveId(cap.id)}
                    onFocus={() => setActiveId(cap.id)}
                    onClick={() => handleSelectCapability(cap.id)}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B54D28]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span
                        className={`font-mono text-xs font-medium tracking-[0.14em] ${
                          isDesktopSelected ? 'text-[#9A3F1F]' : 'text-[#66615A]'
                        }`}
                      >
                        {cap.num}
                      </span>
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isDesktopSelected
                            ? 'border-[#B54D28]/25 bg-[#B54D28]/10 text-[#9A3F1F]'
                            : 'border-[#E6E0D4] bg-[#FAF8F3] text-[#66615A] group-hover:text-[#161513]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-bold text-[#161513]">{cap.title}</span>
                          <span className="rounded-full border border-[#E6E0D4] bg-[#FAF8F3] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#66615A]">
                            {cap.pillar}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-sm text-[#66615A]">{cap.tagline}</p>
                      </div>
                    </div>

                    {/* Desktop Arrow Indicator */}
                    <ArrowRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform duration-200 lg:block ${
                        isDesktopSelected
                          ? 'translate-x-0.5 text-[#9A3F1F]'
                          : 'text-[#66615A]/60 group-hover:translate-x-0.5 group-hover:text-[#161513]'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Mobile / Tablet Chevron Accordion Indicator */}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 lg:hidden ${
                        isMobileExpanded ? 'rotate-180 text-[#9A3F1F]' : 'text-[#66615A]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* MOBILE & TABLET (< lg): Inline Accordion Expansion Inside the Selected Row */}
                  <AnimatePresence initial={false}>
                    {isMobileExpanded && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.28, ease: JUNXION_EASE }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="border-t border-[#E6E0D4] bg-[#FAF8F3]/60 px-4 pb-5 pt-4 sm:px-5">
                          <p className="text-sm leading-[1.65] text-[#66615A]">
                            {cap.description}
                          </p>

                          <div className="mt-4">
                            <CapabilityVisual activeId={cap.id} />
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {cap.deliverables.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1 rounded-full border border-[#E6E0D4] bg-white px-3 py-1 text-xs font-medium text-[#161513]"
                              >
                                <Check className="h-3 w-3 text-[#123C2D]" aria-hidden="true" />
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <Link
                              to={cap.linkTo}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B54D28] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F1E]"
                            >
                              <span>{cap.ctaLabel}</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* DESKTOP (>= lg): Sticky Frosted-Glass Live Preview Panel */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div className="relative overflow-hidden rounded-[28px] border border-white/90 bg-white/80 p-8 shadow-[0_24px_60px_-15px_rgba(11,15,13,0.08)] backdrop-blur-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.12),transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.10),transparent_70%)]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.26, ease: JUNXION_EASE }}
                  className="relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B0F0D] text-[#FAF8F3]">
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A3F1F]">
                          {active.num} // {active.pillar} PILLAR
                        </span>
                        <h3 className="text-2xl font-bold tracking-tight text-[#161513]">
                          {active.title}
                        </h3>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8DDD5] bg-[#E6F0EC] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#123C2D]">
                      Custom Scoped
                    </span>
                  </div>

                  <p className="mt-5 text-base leading-[1.65] text-[#66615A]">
                    {active.description}
                  </p>

                  <div className="mt-6">
                    <CapabilityVisual activeId={active.id} />
                  </div>

                  <div className="mt-6">
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#66615A]">
                      Included in scope
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.deliverables.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E0D4] bg-[#FAF8F3] px-3.5 py-1.5 text-xs font-medium text-[#161513]"
                        >
                          <Check className="h-3.5 w-3.5 text-[#123C2D]" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E0D4] pt-5">
                    <Link
                      to={active.linkTo}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B54D28] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54D28]"
                    >
                      <span>{active.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <Link
                      to="/services"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#161513] underline-offset-4 hover:text-[#9A3F1F] hover:underline"
                    >
                      <span>Compare all services</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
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
