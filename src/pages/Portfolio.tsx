import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

type ProjectCategory = 'All' | 'Clinics' | 'E-Commerce' | 'Hospitality' | 'Interiors' | 'Fitness';

interface ShowcaseProject {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  year: string;
  summary: string;
  deliverables: string[];
  theme: 'sola' | 'koro' | 'ember' | 'noor' | 'pulse';
}

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'sola-dental',
    num: '01',
    title: 'Sola Dental Clinic',
    subtitle: 'Website Redesign + Direct WhatsApp Slot Booking · 2026',
    category: 'Clinics',
    categoryLabel: 'Healthcare & Booking',
    year: '2026',
    summary:
      'A calm, reassuring clinic website concept built so patients can check treatments clearly, pick an open time slot in two taps, and confirm directly inside WhatsApp.',
    deliverables: ['Responsive Web UI', 'Mobile Slot Picker', 'WhatsApp Confirmation', 'Local SEO Structure'],
    theme: 'sola',
  },
  {
    id: 'koro-watches',
    num: '02',
    title: 'Kōro Watches',
    subtitle: 'Shopify Storefront + Mobile Product Launch · 2026',
    category: 'E-Commerce',
    categoryLabel: 'E-Commerce Flagship',
    year: '2026',
    summary:
      'Moody timepiece storefront concept designed around crisp product storytelling, ultra-fast mobile browsing, and friction-free bag and WhatsApp order handoff.',
    deliverables: ['Shopify Storefront', 'Mobile Product Cards', 'Express Bag Flow', 'Technical SEO'],
    theme: 'koro',
  },
  {
    id: 'ember-oak',
    num: '03',
    title: 'Ember & Oak Roastery',
    subtitle: 'Brand Website + Digital Menu & Pickup Flow · 2026',
    category: 'Hospitality',
    categoryLabel: 'Hospitality & Roastery',
    year: '2026',
    summary:
      'Warm hospitality concept crafted for small-batch coffee brands — showcasing seasonal roasts, a clean thumb-friendly menu, and quick pickup order alerts.',
    deliverables: ['Editorial Brand Site', 'Interactive Menu', 'Mobile Pickup Bag', 'Google Maps Setup'],
    theme: 'ember',
  },
  {
    id: 'noor-interiors',
    num: '04',
    title: 'Noor Interiors',
    subtitle: 'Architectural Showcase + Inquiry Funnel · 2026',
    category: 'Interiors',
    categoryLabel: 'Architecture & Spaces',
    year: '2026',
    summary:
      'Serene editorial showcase concept highlighting residential and studio interiors with spacious photography framing and direct consultation requests.',
    deliverables: ['Custom Editorial Site', 'Gallery Navigation', 'Consultation CTA', 'Speed Optimization'],
    theme: 'noor',
  },
  {
    id: 'pulse-fitness',
    num: '05',
    title: 'Pulse Athletic Club',
    subtitle: 'Strength Gym Site + Class Pass Lead Flow · 2026',
    category: 'Fitness',
    categoryLabel: 'Fitness & Wellness',
    year: '2026',
    summary:
      'High-energy fitness club concept presenting daily classes, trainer schedules, and one-tap trial pass bookings built primarily for mobile visitors.',
    deliverables: ['Mobile-First Layout', 'Class Schedule UI', 'Trial Pass Flow', 'WhatsApp Lead Hook'],
    theme: 'pulse',
  },
];

const CATEGORIES: ProjectCategory[] = ['All', 'Clinics', 'E-Commerce', 'Hospitality', 'Interiors', 'Fitness'];

const PORTFOLIO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://junxion.dev/portfolio' },
  ],
};

function DualDevicePreview({
  project,
  compact = false,
}: {
  project: ShowcaseProject;
  compact?: boolean;
}) {
  if (project.theme === 'sola') {
    return (
      <div className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#ECF7F5] to-[#B9E0D9] text-[#0D2B27] ${compact ? 'h-[236px] p-4' : 'h-[280px] sm:h-[316px] p-5 sm:p-6'}`}>
        {/* Desktop window */}
        <div className={`flex h-full flex-col justify-between rounded-2xl border border-white/60 bg-white/88 p-4 shadow-[0_24px_48px_rgba(13,43,39,0.2)] ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}>
          <div className="flex items-center justify-between text-[10px] font-extrabold tracking-wide">
            <span>SOLA DENTAL</span>
            <span className="opacity-70">Book Visit →</span>
          </div>
          <div>
            <p className={`font-display font-bold leading-[0.98] tracking-[-0.03em] ${compact ? 'text-[26px]' : 'text-[26px] sm:text-[32px]'}`}>
              Modern care.
              <br />
              Gentle smiles.
            </p>
            <p className="mt-2 max-w-[230px] text-[11px] leading-snug text-[#0D2B27]/72">
              Clear treatments, transparent pricing, instant WhatsApp booking.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#0D2B27] px-3.5 py-1.5 text-[10.5px] font-bold text-white">
              Book Tue 4:30 PM
            </span>
          </div>
        </div>
        {/* Tall Phone (desktop/tablet side preview) */}
        <div className={`absolute right-5 hidden rotate-[3deg] rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_22px_44px_rgba(0,0,0,0.45)] sm:block ${compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'}`}>
          <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#F7FCFB] p-2 text-[#0D2B27]">
            <div>
              <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
              <p className="mt-2.5 text-[9px] font-extrabold">Select Slot</p>
              <div className="mt-2 grid gap-1.5 font-mono text-[8px]">
                <span className="rounded-md bg-[#D8EEE9] py-1.5 text-center">11:00 AM</span>
                <span className="rounded-md bg-[#0D2B27] py-1.5 text-center font-bold text-white">4:30 PM ✓</span>
                <span className="rounded-md bg-[#D8EEE9] py-1.5 text-center">6:00 PM</span>
              </div>
            </div>
            <div className="rounded-full bg-[#14B866] py-1 text-center text-[7.5px] font-extrabold text-white">
              WhatsApp Ready
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.theme === 'koro') {
    return (
      <div
        className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 text-pureWhite ${compact ? 'h-[236px] p-4' : 'h-[280px] sm:h-[316px] p-5 sm:p-6'}`}
        style={{ background: 'radial-gradient(circle at 60% 45%, rgba(215,243,106,0.22), #151713 58%, #070806 100%)' }}
      >
        <div className={`flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#10120E]/90 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}>
          <div className="flex items-center justify-between font-mono text-[10px] text-electricLime">
            <span>KŌRO GENEVA</span>
            <span>CART (2)</span>
          </div>
          <div>
            <p className={`font-display font-bold leading-[0.98] tracking-[-0.03em] ${compact ? 'text-[26px]' : 'text-[26px] sm:text-[32px]'}`}>
              Obsidian
              <br />
              Series 04
            </p>
            <p className="mt-1.5 font-mono text-xs text-pureWhite/78 tabular-nums">Rs. 24,500</p>
            <span className="mt-3 inline-flex rounded-full bg-electricLime px-3.5 py-1.5 text-[10.5px] font-extrabold text-ink">
              Add to Bag
            </span>
          </div>
        </div>
        <div className={`absolute right-5 hidden rotate-[3deg] rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_22px_44px_rgba(0,0,0,0.65)] sm:block ${compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'}`}>
          <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#0C0E0A] p-2 text-pureWhite">
            <div>
              <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
              <div className="mt-2.5 flex h-[96px] items-center justify-center rounded-xl border border-electricLime/30 bg-[#181B14]">
                <span className="relative h-12 w-12 rounded-full border-2 border-electricLime shadow-[0_0_16px_rgba(215,243,106,0.3)]" />
              </div>
              <p className="mt-2 font-display text-[10px] font-bold">Series 04</p>
              <p className="font-mono text-[8px] text-electricLime">Rs. 24,500</p>
            </div>
            <div className="rounded-full bg-electricLime py-1 text-center text-[7.5px] font-extrabold text-ink">
              Checkout
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.theme === 'ember') {
    return (
      <div className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#331F14] via-[#1B100A] to-[#0D0805] text-[#F8ECDF] ${compact ? 'h-[236px] p-4' : 'h-[280px] sm:h-[316px] p-5 sm:p-6'}`}>
        <div className={`flex h-full flex-col justify-between rounded-2xl border border-[#E7B582]/25 bg-[#190F09]/85 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}>
          <div className="flex items-center justify-between font-mono text-[10px] text-[#E7B582]">
            <span>EMBER &amp; OAK</span>
            <span>MENU (2)</span>
          </div>
          <div>
            <p className={`font-serif italic leading-[0.94] text-[#F8E1C8] ${compact ? 'text-[34px]' : 'text-[36px] sm:text-[42px]'}`}>
              Small-batch
              <br />
              roastery.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#E7B582] px-3.5 py-1.5 text-[10.5px] font-bold text-[#1B100A]">
              View Menu →
            </span>
          </div>
        </div>
        <div className={`absolute right-5 hidden rotate-[3deg] rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_22px_44px_rgba(0,0,0,0.65)] sm:block ${compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'}`}>
          <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#170E08] p-2 text-[#F8ECDF]">
            <div>
              <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
              <p className="mt-2.5 font-mono text-[8px] text-[#E7B582]">TODAY</p>
              <div className="mt-2 space-y-1.5 text-[8.5px]">
                <div className="rounded-lg bg-white/10 p-1.5">Flat White · Rs. 650</div>
                <div className="rounded-lg bg-white/10 p-1.5">Croissant · Rs. 480</div>
              </div>
            </div>
            <div className="rounded-full bg-[#E7B582] py-1 text-center text-[7.5px] font-extrabold text-[#1B100A]">
              Pickup Bag
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.theme === 'noor') {
    return (
      <div className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#EFE8DC] to-[#D2C3AD] text-[#241F19] ${compact ? 'h-[236px] p-4' : 'h-[280px] sm:h-[316px] p-5 sm:p-6'}`}>
        <div className={`flex h-full flex-col justify-between rounded-2xl border border-white/60 bg-white/84 p-4 shadow-[0_24px_48px_rgba(36,31,25,0.2)] ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}>
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span>NOOR STUDIO</span>
            <span className="opacity-65">PROJECTS</span>
          </div>
          <div>
            <p className={`font-serif italic leading-[0.95] ${compact ? 'text-[34px]' : 'text-[36px] sm:text-[42px]'}`}>
              Quiet spaces
              <br />
              built to last.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#241F19] px-3.5 py-1.5 text-[10.5px] font-bold text-[#F4EFE6]">
              Book Consult
            </span>
          </div>
        </div>
        <div className={`absolute right-5 hidden rotate-[3deg] rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_22px_44px_rgba(0,0,0,0.45)] sm:block ${compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'}`}>
          <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#F7F3EB] p-2 text-[#241F19]">
            <div>
              <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
              <div className="mt-2.5 h-24 rounded-xl bg-gradient-to-br from-[#C8B79D] to-[#7D6C55]" />
              <p className="mt-2 font-display text-[9.5px] font-bold">Courtyard House</p>
            </div>
            <div className="rounded-full bg-[#241F19] py-1 text-center text-[7.5px] font-bold text-white">
              View Space
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 text-pureWhite ${compact ? 'h-[236px] p-4' : 'h-[280px] sm:h-[316px] p-5 sm:p-6'}`}
      style={{ background: 'radial-gradient(circle at 60% 38%, rgba(215,243,106,0.28), #171A12 62%, #0A0B08 100%)' }}
    >
      <div className={`flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#10120E]/88 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.5)] ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}>
        <div className="flex items-center justify-between font-mono text-[10px] text-electricLime">
          <span>PULSE CLUB</span>
          <span>CLASSES</span>
        </div>
        <div>
          <p className={`font-display font-bold leading-[0.94] tracking-[-0.04em] ${compact ? 'text-[30px]' : 'text-[30px] sm:text-[36px]'}`}>
            TRAIN
            <br />
            <span className="text-electricLime">HARDER.</span>
          </p>
          <span className="mt-3 inline-flex rounded-full bg-electricLime px-3.5 py-1.5 text-[10.5px] font-extrabold text-ink">
            Free Trial Pass
          </span>
        </div>
      </div>
      <div className={`absolute right-5 hidden rotate-[3deg] rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_22px_44px_rgba(0,0,0,0.65)] sm:block ${compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'}`}>
        <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#0D0F0B] p-2 text-pureWhite">
          <div>
            <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
            <p className="mt-2.5 font-mono text-[8px] text-electricLime">SCHEDULE</p>
            <div className="mt-2 space-y-1.5 text-[8.5px]">
              <div className="rounded-lg border border-electricLime/35 bg-electricLime/15 p-1.5">HIIT · 6:00 PM</div>
              <div className="rounded-lg bg-white/10 p-1.5">Strength · 7:30 PM</div>
            </div>
          </div>
          <div className="rounded-full bg-electricLime py-1 text-center text-[7.5px] font-extrabold text-ink">
            Book Pass
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return SHOWCASE_PROJECTS;
    return SHOWCASE_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Reset scroll position when switching category filters
  useEffect(() => {
    setActiveIdx(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [activeCategory, reducedMotion]);

  // Lock scroll & support Escape when inspection modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || visibleProjects.length === 0) return;
    const firstCard = el.querySelector<HTMLElement>('[data-reel-card]');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24;
    const idx = Math.round(el.scrollLeft / Math.max(step, 1));
    setActiveIdx(Math.min(visibleProjects.length - 1, Math.max(0, idx)));
  };

  const scrollToIndex = (targetIdx: number) => {
    const el = trackRef.current;
    if (!el || visibleProjects.length === 0) return;
    const clamped = Math.min(visibleProjects.length - 1, Math.max(0, targetIdx));
    const cards = el.querySelectorAll<HTMLElement>('[data-reel-card]');
    const card = cards[clamped];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - (window.innerWidth < 640 ? 16 : 48),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
    setActiveIdx(clamped);
  };

  const currentProject = visibleProjects[activeIdx] ?? visibleProjects[0];
  const progressPct =
    visibleProjects.length <= 1 ? 100 : ((activeIdx + 1) / visibleProjects.length) * 100;
  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, I saw your portfolio concepts and would like a quote.') ??
    '/contact';

  return (
    <>
      <SeoHead
        title="Portfolio | JUNXION Digital Studio"
        description="Explore interactive desktop and mobile website concepts across clinics, e-commerce, hospitality, interiors, and fitness built by JUNXION Digital Studio."
        canonicalPath="/portfolio"
        jsonLd={PORTFOLIO_SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-warmCanvas text-ink">
        {/* 1. Split Warm Cream Editorial Hero */}
        <section className="relative bg-warmCanvas pb-10 pt-10 sm:pb-12 sm:pt-14">
          <div
            aria-hidden="true"
            className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-55"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-pureWhite/85 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/85 backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-electricLime ring-1 ring-ink/30"
                  />
                  Portfolio · Selected Concepts
                </span>

                <h1
                  className="mt-4 font-display font-bold tracking-[-0.035em] text-ink"
                  style={{ fontSize: 'clamp(2.65rem, 6vw, 4.75rem)', lineHeight: 0.98 }}
                >
                  Real craft.
                  <br />
                  <span className="inline-block bg-electricLime px-3 pb-1.5 pt-0.5 font-serif font-normal italic tracking-[-0.02em] leading-[0.95]">
                    Every screen.
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-[24px] border border-ink/12 bg-pureWhite/78 p-5 sm:p-6 backdrop-blur-xl shadow-[0_20px_44px_-24px_rgba(20,21,18,0.22)]">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/55">
                    Featured Showcase
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink">
                    Desktop + mobile previews
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                    Smooth horizontal reel on desktop. Native thumb-swipe carousel on phones.
                  </p>
                </div>
              </div>
            </div>

            {/* Category Filter Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-5">
              <div
                role="tablist"
                aria-label="Filter projects by industry"
                className="flex flex-wrap items-center gap-2"
              >
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === 'All'
                      ? SHOWCASE_PROJECTS.length
                      : SHOWCASE_PROJECTS.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat)}
                      className={`inline-flex min-h-[38px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                        isActive
                          ? 'border-ink bg-ink text-electricLime'
                          : 'border-ink/15 bg-pureWhite/75 text-ink/75 hover:border-ink/40 hover:text-ink'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>

              <span className="hidden font-mono text-[11px] tracking-[0.16em] text-ink/50 lg:inline">
                32°09&apos;N · 74°11&apos;E
              </span>
            </div>
          </div>
        </section>

        {/* 2. Dark Frosted-Glass Dual-Device Horizontal Reel */}
        <section
          aria-label="Portfolio project reel"
          className="relative overflow-hidden bg-ink py-14 text-pureWhite sm:py-16 lg:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[4%] top-12 h-[420px] w-[420px] rounded-full bg-[#68CFC2]/18 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[48%] top-20 h-[440px] w-[440px] rounded-full bg-electricLime/18 blur-[130px]"
          />

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="no-scrollbar relative z-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 sm:gap-6 sm:px-8 lg:px-12"
            style={{ scrollbarWidth: 'none' }}
          >
            {visibleProjects.map((project, idx) => {
              const isFocus = idx === activeIdx;
              return (
                <motion.article
                  key={project.id}
                  data-reel-card
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    delay: reducedMotion ? 0 : idx * 0.05,
                    ease: JUNXION_EASE,
                  }}
                  className={`flex w-[86vw] max-w-[356px] shrink-0 snap-start flex-col justify-between rounded-[28px] border p-5 backdrop-blur-2xl transition-[border-color,box-shadow,transform] duration-300 sm:w-[640px] sm:max-w-none sm:rounded-[32px] sm:p-6 lg:w-[690px] ${
                    isFocus
                      ? 'border-electricLime/55 bg-gradient-to-br from-white/[0.11] to-white/[0.025] shadow-[0_38px_84px_rgba(0,0,0,0.82),0_0_52px_-18px_rgba(215,243,106,0.3)]'
                      : 'border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-[0_28px_64px_rgba(0,0,0,0.68)] hover:border-white/30'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                    <span className={isFocus ? 'text-electricLime' : 'text-pureWhite/65'}>
                      {project.num} · {project.categoryLabel}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[9.5px] ${
                        isFocus
                          ? 'border-electricLime/45 bg-black/40 text-electricLime'
                          : 'border-white/20 bg-black/40 text-pureWhite/75'
                      }`}
                    >
                      Concept
                    </span>
                  </div>

                  <DualDevicePreview project={project} />

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-pureWhite sm:text-[28px]">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-xs text-pureWhite/66 sm:text-[13px]">
                        {project.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(project);
                      }}
                      className={`inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold transition-colors sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                        isFocus
                          ? 'bg-electricLime text-ink hover:bg-pureWhite'
                          : 'border border-white/20 bg-white/[0.1] text-pureWhite hover:border-electricLime hover:bg-electricLime hover:text-ink'
                      }`}
                    >
                      <span>Open Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Scroll Progress Rail + Prev/Next Controls */}
          <div className="relative z-10 mx-auto mt-6 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-electricLime">
              {currentProject
                ? `${currentProject.num} — ${currentProject.title}`
                : '00'}
            </span>

            <div className="hidden h-[3px] flex-1 max-w-xl rounded-full bg-white/15 sm:block">
              <div
                className="h-full rounded-full bg-electricLime shadow-[0_0_12px_rgba(215,243,106,0.7)] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                disabled={activeIdx <= 0}
                onClick={() => scrollToIndex(activeIdx - 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[44px] text-center font-mono text-[11px] text-pureWhite/65 tabular-nums">
                {String(activeIdx + 1).padStart(2, '0')} / {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Next project"
                disabled={activeIdx >= visibleProjects.length - 1}
                onClick={() => scrollToIndex(activeIdx + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="relative z-10 mx-auto mt-5 max-w-7xl px-4 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-pureWhite/42 sm:px-6 lg:px-8">
            Studio concepts previewing layout &amp; craft — real client launches replace these slots as they go live.
          </p>
        </section>

        {/* 3. Taller Rounded High-Converting CTA Section */}
        <section
          aria-labelledby="portfolio-cta-heading"
          className="relative bg-warmCanvas py-14 sm:py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-50"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              className="relative overflow-hidden rounded-[30px] bg-electricLime p-6 text-ink shadow-[0_34px_80px_-26px_rgba(20,21,18,0.28),inset_0_1px_0_rgba(255,255,255,0.55)] sm:rounded-[38px] sm:p-10 lg:p-16"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(20,21,18,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,21,18,0.06) 1px, transparent 1px), radial-gradient(circle at 12% 18%, rgba(255,255,255,0.38), transparent 52%)',
                backgroundSize: '56px 56px, 56px 56px, 100% 100%',
              }}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ink/[0.09] px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
                    Start your project · Reply in 24h
                  </span>

                  <h2
                    id="portfolio-cta-heading"
                    className="mt-5 font-display font-bold tracking-[-0.04em] text-ink"
                    style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)', lineHeight: 1.02 }}
                  >
                    Ready to build something{' '}
                    <span className="font-serif font-normal italic underline decoration-ink/35 decoration-2 underline-offset-[6px]">
                      customers trust?
                    </span>
                  </h2>

                  <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-ink/82 sm:text-lg">
                    Tell us about your business in 30 seconds. We reply within 24 hours with a clear
                    fixed price, timeline, and honest recommendation — in writing.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {['Fixed written quote', 'Fast mobile & SEO ready', '100% ownership'].map(
                      (item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ink/[0.08] px-3.5 py-2 text-xs font-bold text-ink sm:text-[13px]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} aria-hidden="true" />
                          <span>{item}</span>
                        </span>
                      )
                    )}
                  </div>
                </div>

                {/* High-contrast Dark Obsidian Action Card */}
                <div className="relative overflow-hidden rounded-[26px] border border-white/12 bg-ink p-6 text-pureWhite shadow-[0_30px_64px_-18px_rgba(0,0,0,0.52)] sm:rounded-[28px] sm:p-8 lg:col-span-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-electricLime/20 blur-2xl"
                  />
                  <div className="relative">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electricLime">
                      Direct &amp; Fast
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-[26px]">
                      Get your exact quote today.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pureWhite/68">
                      No confusing retainers or surprise fees. Choose the easiest way to reach us.
                    </p>

                    <div className="mt-6 space-y-3">
                      <Link
                        to="/contact"
                        onClick={() =>
                          trackEvent('cta_start_project', { location: 'portfolio_bottom_cta' })
                        }
                        className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-bold text-ink shadow-[0_0_28px_rgba(215,243,106,0.28)] transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                      >
                        <span>Get Free Written Quote</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                      </Link>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('cta_whatsapp', { location: 'portfolio_bottom_cta' })
                        }
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-bold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </a>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-4 font-mono text-[11px] text-pureWhite/58">
                      <span>{SITE_CONFIG.email}</span>
                      <span>{SITE_CONFIG.whatsappDisplay}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Accessible Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/78 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="study-modal-title"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: JUNXION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/15 bg-[#151713] p-5 text-pureWhite shadow-[0_40px_96px_rgba(0,0,0,0.9)] sm:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                  <span className="text-electricLime">
                    {selectedProject.num} · {selectedProject.categoryLabel}
                  </span>
                  <span className="rounded-full border border-electricLime/40 bg-electricLime/10 px-2.5 py-0.5 text-[9.5px] text-electricLime">
                    Studio Concept
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <DualDevicePreview project={selectedProject} compact />

              <h3
                id="study-modal-title"
                className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pureWhite/76 sm:text-[15px]">
                {selectedProject.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {selectedProject.deliverables.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-pureWhite/88"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-pureWhite/55">
                  Concept preview showcasing layout, speed &amp; mobile polish.
                </p>
                <Link
                  to="/contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-pureWhite"
                >
                  <span>Scope a similar build</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
