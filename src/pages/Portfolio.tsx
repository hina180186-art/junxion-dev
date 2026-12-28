import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroLineRise, SpotlightCard, useReducedMotion } from '../components/MotionPrimitives';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

type FilterCategory = 'All' | 'Websites' | 'E-Commerce' | 'Local Booking';

interface ConceptProject {
  id: string;
  title: string;
  category: Exclude<FilterCategory, 'All'>;
  industryLabel: string;
  timeline: string;
  problem: string;
  uiDecision: string;
  deliverables: string[];
  featured?: boolean;
  theme: 'sola' | 'koro' | 'ember' | 'noor' | 'pulse';
}

const CONCEPTS: ConceptProject[] = [
  {
    id: 'sola-dental',
    title: 'Sola Dental Clinic',
    category: 'Local Booking',
    industryLabel: 'Healthcare · Concept Showcase',
    timeline: 'Typical build: 1–2 weeks',
    problem: 'Patients abandon cluttered clinic sites when they cannot find services or book fast on mobile.',
    uiDecision: 'Calm pastel hero, clear treatment layout, and a 2-tap slot picker that opens WhatsApp pre-filled.',
    deliverables: ['Responsive Web UI', 'Mobile Slot Picker', 'WhatsApp Confirmation', 'Local SEO Setup'],
    featured: true,
    theme: 'sola',
  },
  {
    id: 'koro-watches',
    title: 'Kōro Watches',
    category: 'E-Commerce',
    industryLabel: 'Shopify Store · Concept Showcase',
    timeline: 'Typical build: 1–2 weeks',
    problem: 'High-ticket watch shoppers hesitate on slow stores with clunky carts and unclear COD policies.',
    uiDecision: 'High-contrast dark product showcase with instant bag feedback, COD callouts, and WhatsApp order support.',
    deliverables: ['Shopify Storefront', 'Mobile Product Cards', 'Express Bag Flow', 'Technical SEO'],
    theme: 'koro',
  },
  {
    id: 'ember-oak',
    title: 'Ember & Oak Roastery',
    category: 'Local Booking',
    industryLabel: 'Hospitality · Concept Showcase',
    timeline: 'Typical build: 7–12 days',
    problem: 'PDF menus and Instagram DMs force cafés to lose quick pickup orders and local search visitors.',
    uiDecision: 'Warm editorial brand page with a thumb-friendly digital menu and instant location/pickup links.',
    deliverables: ['Brand Website', 'Interactive Menu', 'Pickup Inquiry Flow', 'Google Maps Setup'],
    theme: 'ember',
  },
  {
    id: 'noor-interiors',
    title: 'Noor Interiors',
    category: 'Websites',
    industryLabel: 'Architecture · Concept Showcase',
    timeline: 'Typical build: 1–3 weeks',
    problem: 'Interior studios struggle to stand out when photography is cramped inside slow gallery templates.',
    uiDecision: 'Quiet editorial framing with fast image loading and a single consultation CTA on every view.',
    deliverables: ['Custom Editorial Site', 'Gallery Layout', 'Consultation Flow', '4G Speed Tuning'],
    theme: 'noor',
  },
  {
    id: 'pulse-fitness',
    title: 'Pulse Athletic Club',
    category: 'Websites',
    industryLabel: 'Fitness · Concept Showcase',
    timeline: 'Typical build: 7–12 days',
    problem: 'Local gyms lose trial members because schedules and membership options are buried on social feeds.',
    uiDecision: 'Bold mobile-first schedule grid and one-tap trial pass request connected straight to WhatsApp.',
    deliverables: ['Mobile-First Website', 'Class Schedule UI', 'Trial Pass CTA', 'WhatsApp Lead Hook'],
    theme: 'pulse',
  },
];

const FILTERS: FilterCategory[] = ['All', 'Websites', 'E-Commerce', 'Local Booking'];

const PORTFOLIO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'JUNXION Digital Studio — Concept Showcase Portfolio',
  url: 'https://junxion.dev/portfolio',
  description:
    'Concept website and store showcases demonstrating mobile-first UX, WhatsApp booking flows, and fast builds across clinics, e-commerce, cafés, interiors, and fitness.',
};

function ConceptStage({ theme, featured }: { theme: ConceptProject['theme']; featured?: boolean }) {
  if (theme === 'sola') {
    return (
      <div
        className={`relative overflow-hidden rounded-[20px] border border-ink/10 bg-[#DCEBE6] p-5 text-ink sm:p-7 ${
          featured ? 'flex flex-col justify-between gap-6 md:flex-row md:items-center' : ''
        }`}
      >
        <div className="max-w-md">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">
            <span>Sola Dental</span>
            <span>Book Slot</span>
          </div>
          <p className={`mt-3 font-display font-bold leading-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            Modern care. Gentle smiles.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-sm">
            Clear treatments, transparent pricing, and 2-tap WhatsApp confirmation.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-pureWhite">
            Book Tue 4:30 PM
          </span>
        </div>

        <div className="w-full max-w-[230px] shrink-0 rounded-2xl border border-ink/15 bg-pureWhite p-3.5 shadow-sm">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/55">Select Time</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-center font-mono text-[10px]">
            {['11:00 AM', '2:30 PM', '4:30 PM', '6:00 PM'].map((slot, i) => (
              <span
                key={slot}
                className={`rounded-lg border py-1.5 ${
                  i === 2
                    ? 'border-ink bg-ink font-bold text-electricLime'
                    : 'border-ink/12 bg-warmCanvas text-ink/75'
                }`}
              >
                {slot}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#25D366]/15 px-2.5 py-1.5 text-[10px] font-semibold text-ink">
            <span className="inline-flex items-center gap-1">
              <MessageCircle className="h-3 w-3" /> WhatsApp Ready
            </span>
            <Check className="h-3 w-3" />
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'koro') {
    return (
      <div className="rounded-[20px] border border-white/10 bg-[#141612] p-5 text-pureWhite">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-electricLime/85">
          <span>Kōro Watches</span>
          <span className="inline-flex items-center gap-1">
            <ShoppingBag className="h-3 w-3" /> Bag
          </span>
        </div>
        <p className="mt-3 font-display text-xl font-bold">Obsidian Series 04</p>
        <p className="mt-1 text-xs text-pureWhite/65">Fast mobile product drops &amp; COD checkout.</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-xs text-pureWhite/80">Express COD</span>
          <span className="rounded-full bg-electricLime px-3.5 py-1 text-[11px] font-bold text-ink">
            Add to Bag
          </span>
        </div>
      </div>
    );
  }

  if (theme === 'ember') {
    return (
      <div className="rounded-[20px] border border-white/10 bg-[#241D17] p-5 text-warmCanvas">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-warmCanvas/60">
          <span>Ember &amp; Oak</span>
          <span>Digital Menu</span>
        </div>
        <p className="mt-3 font-display text-xl font-bold">Small-batch roasts, ready warm.</p>
        <p className="mt-1 text-xs text-warmCanvas/70">Seasonal blends, pickup orders &amp; Maps link.</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="rounded-full border border-warmCanvas/25 px-3 py-0.5 text-[10px]">
            Pour Over · Espresso
          </span>
          <span className="text-[11px] font-semibold text-electricLime">Order Pickup →</span>
        </div>
      </div>
    );
  }

  if (theme === 'noor') {
    return (
      <div className="rounded-[20px] border border-ink/10 bg-[#EFEAE0] p-5 text-ink">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink/55">
          <span>Noor Interiors</span>
          <span>Editorial</span>
        </div>
        <p className="mt-3 font-display text-xl font-bold">Spaces shaped by calm light.</p>
        <p className="mt-1 text-xs text-ink/70">Minimal residential portfolio with direct inquiry CTA.</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[10px] text-ink/60">Fast 4G Gallery</span>
          <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-semibold text-pureWhite">
            Book Consult
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[20px] border border-white/10 bg-[#1B1D16] p-5 text-pureWhite">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-electricLime/85">
        <span>Pulse Athletic</span>
        <span>Trial Pass</span>
      </div>
      <p className="mt-3 font-display text-xl font-bold">Train smarter. Move daily.</p>
      <p className="mt-1 text-xs text-pureWhite/65">Weekly class schedule &amp; 1-tap WhatsApp trial.</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-pureWhite/80">
          Strength · HIIT
        </span>
        <span className="rounded-full bg-electricLime px-3 py-1 text-[10px] font-bold text-ink">
          Claim Pass
        </span>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [selected, setSelected] = useState<ConceptProject | null>(null);
  const reducedMotion = useReducedMotion();

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return CONCEPTS;
    return CONCEPTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  const directWaHref =
    getWhatsappUrl('Hi JUNXION, I saw your portfolio concepts and would like a fixed quote.') ??
    SITE_CONFIG.whatsappDirectUrl;

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Web Design, E-Commerce & Clinic Website Portfolio | JUNXION"
        description="Explore fast mobile-first website concepts across clinics, Shopify e-commerce, hospitality, interiors, and fitness built by JUNXION Digital Studio in Gujranwala."
        canonicalPath="/portfolio"
        jsonLd={PORTFOLIO_SCHEMA}
      />

      {/* 1. COMPACT HERO */}
      <section className="relative overflow-hidden bg-ink pb-10 pt-8 sm:pb-14 sm:pt-12">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/85">
                Concept Showcase · Websites &amp; Stores
              </span>
            </div>

            <h1
              className="mt-5 font-display font-bold tracking-[-0.035em] text-pureWhite"
              style={{ fontSize: 'clamp(2.35rem, 5vw, 4.15rem)', lineHeight: 1.03 }}
            >
              <HeroLineRise delay={0.03}>Websites &amp; stores</HeroLineRise>
              <HeroLineRise delay={0.1}>
                built for{' '}
                <span className="font-serif font-normal italic text-electricLime">
                  growing brands.
                </span>
              </HeroLineRise>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pureWhite/72 sm:text-base">
              Transparent studio concept builds showing how we structure fast mobile layouts,
              clear offers, and direct WhatsApp inquiries. Every slot is replaced as real client
              launches go live.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_start_project', { location: 'portfolio_hero' })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-electricLime px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'portfolio_hero' })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WARM CREAM FILTER BAR (Zero `(1)` counts, min-h-[44px] tap targets) */}
      <section
        aria-label="Filter showcase concepts"
        className="border-y border-ink/10 bg-warmCanvas py-4 text-ink"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div role="tablist" aria-label="Project categories" className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative z-10 inline-flex min-h-[44px] items-center rounded-full border px-5 py-2 text-xs font-semibold transition-colors active:scale-[0.97] ${
                    isActive
                      ? 'border-ink text-electricLime'
                      : 'border-ink/15 bg-pureWhite text-ink/80 hover:border-ink/45'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/60">
            Click any concept for Problem → Decision → Deliverables
          </p>
        </div>
      </section>

      {/* 3. NON-STICKY 2-COLUMN BENTO SHOWCASE GRID (Zero dead black void!) */}
      <section className="bg-ink py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const isFeatured = activeCategory === 'All' && project.featured;
              return (
                <SpotlightCard
                  key={project.id}
                  delay={idx * 0.05}
                  className={`group rounded-[26px] border border-white/10 bg-white/[0.035] hover:border-electricLime/60 ${
                    isFeatured ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex h-full flex-col justify-between p-5 sm:p-7">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-electricLime/35 bg-electricLime/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-electricLime">
                          {project.industryLabel}
                        </span>
                        <span className="font-mono text-[11px] text-pureWhite/55">
                          {project.timeline}
                        </span>
                      </div>

                      <ConceptStage theme={project.theme} featured={isFeatured} />

                      <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-pureWhite">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-pureWhite/70">
                        <strong className="text-pureWhite/90">Problem:</strong> {project.problem}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-pureWhite/70">
                        <strong className="text-electricLime/90">Decision:</strong>{' '}
                        {project.uiDecision}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-electricLime px-5 py-2 text-xs font-bold text-ink transition-colors hover:bg-pureWhite"
                      >
                        <span>View Study &amp; Deliverables</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <a
                        href={
                          getWhatsappUrl(
                            `Hi JUNXION, I like the "${project.title}" concept style. Can we discuss a fixed quote?`
                          ) ?? SITE_CONFIG.whatsappDirectUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Want this style?</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONCEPT STUDY MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-concept-title"
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-white/15 bg-ink p-6 text-pureWhite shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-electricLime/40 bg-electricLime/10 px-3 py-1 font-mono text-[10px] font-semibold text-electricLime">
                    {selected.industryLabel}
                  </span>
                  <h2 id="modal-concept-title" className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-pureWhite hover:border-electricLime hover:text-electricLime"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5">
                <ConceptStage theme={selected.theme} featured />
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-pureWhite/78">
                <p>
                  <strong className="text-pureWhite">Problem:</strong> {selected.problem}
                </p>
                <p>
                  <strong className="text-electricLime">UI Decision:</strong> {selected.uiDecision}
                </p>
                <p>
                  <strong className="text-pureWhite">Typical Timeline:</strong>{' '}
                  {selected.timeline.replace('Typical build: ', '')}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-pureWhite/85"
                  >
                    {d}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={
                    getWhatsappUrl(
                      `Hi JUNXION, I want a build similar to the "${selected.title}" concept. Can you send a fixed written quote?`
                    ) ?? SITE_CONFIG.whatsappDirectUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-bold text-ink hover:bg-pureWhite"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Want this style? WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-pureWhite hover:border-electricLime hover:text-electricLime"
                >
                  Get Written Quote
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
