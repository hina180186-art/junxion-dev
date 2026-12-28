import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroLineRise, JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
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

const VALUE_ROWS = [
  {
    num: '01',
    icon: Sparkles,
    title: 'Conversion-first visual craft',
    body: 'Every layout puts what you sell, who you help, and what to do next in the very first screen — no confusing templates or filler.',
  },
  {
    num: '02',
    icon: Gauge,
    title: 'Fast mobile speed & SEO structure',
    body: 'Engineered to load quickly on mobile data with clean headings, structured metadata, and Google-ready foundations built in from day one.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'WhatsApp leads & 100% ownership',
    body: 'Direct WhatsApp buttons replace clumsy forms so customers message you immediately. At launch, every file, domain, and login is yours.',
  },
];

const PORTFOLIO_FAQS = [
  {
    q: 'Are these live client sites or studio concepts?',
    a: 'Every project shown right now is honestly labelled as a studio concept to preview our design craft, mobile speed, and booking/store flows. As real client launches go live, they replace these slots.',
  },
  {
    q: 'Can you build a similar website for my business?',
    a: 'Yes. Tap "Open Study" on any concept, then hit "Scope a similar build" or message us on WhatsApp. We adapt the layout, colors, copy, and features specifically to your brand and budget.',
  },
  {
    q: 'Which platform should I pick — Custom Code, WordPress, or Shopify?',
    a: 'Custom code is fastest for flagship business sites and custom features. WordPress suits businesses that want easy self-editing. Shopify is ideal for online stores and product catalogs. We recommend the best fit in writing.',
  },
  {
    q: 'Do I own the website, domain, and accounts after launch?',
    a: '100%. Once delivered, your domain, hosting, source code, and store accounts are completely in your name with zero lock-in.',
  },
];

const PORTFOLIO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://junxion.dev/portfolio' },
  ],
};

// Desktop sticky reel card geometry (matches Tailwind classes below)
const DESKTOP_CARD_W = 680;
const DESKTOP_CARD_GAP = 40;
const DESKTOP_STEP = DESKTOP_CARD_W + DESKTOP_CARD_GAP;

function useIsDesktopLg() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

function DualDevicePreview({
  project,
  compact = false,
  parallaxActive = false,
}: {
  project: ShowcaseProject;
  compact?: boolean;
  parallaxActive?: boolean;
}) {
  const phoneShiftClass = parallaxActive
    ? 'sm:-translate-x-1 sm:-translate-y-1 sm:rotate-[1.5deg]'
    : 'sm:translate-x-1 sm:translate-y-1 sm:rotate-[4deg]';

  const phoneBase = `absolute right-5 hidden rounded-[24px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_24px_48px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out sm:block ${phoneShiftClass} ${
    compact ? 'bottom-3 h-[212px] w-[112px]' : 'bottom-4 h-[252px] w-[126px]'
  }`;

  if (project.theme === 'sola') {
    return (
      <div
        className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#ECF7F5] to-[#B9E0D9] text-[#0D2B27] ${
          compact ? 'h-[236px] p-4' : 'h-[268px] p-5 sm:h-[304px] sm:p-6'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-between rounded-2xl border border-white/60 bg-white/88 p-4 shadow-[0_24px_48px_rgba(13,43,39,0.2)] transition-transform duration-500 ${
            parallaxActive ? 'sm:translate-x-0.5' : ''
          } ${compact ? 'w-full' : 'w-full sm:w-[68%]'}`}
        >
          <div className="flex items-center justify-between text-[10px] font-extrabold tracking-wide">
            <span>SOLA DENTAL</span>
            <span className="opacity-70">Book Visit →</span>
          </div>
          <div>
            <p
              className={`font-display font-bold leading-[0.98] tracking-[-0.03em] ${
                compact ? 'text-[26px]' : 'text-[26px] sm:text-[32px]'
              }`}
            >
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
        <div className={phoneBase}>
          <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#F7FCFB] p-2 text-[#0D2B27]">
            <div>
              <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
              <p className="mt-2.5 text-[9px] font-extrabold">Select Slot</p>
              <div className="mt-2 grid gap-1.5 font-mono text-[8px]">
                <span className="rounded-md bg-[#D8EEE9] py-1.5 text-center">11:00 AM</span>
                <span className="rounded-md bg-[#0D2B27] py-1.5 text-center font-bold text-white">
                  4:30 PM ✓
                </span>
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
        className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 text-pureWhite ${
          compact ? 'h-[236px] p-4' : 'h-[268px] p-5 sm:h-[304px] sm:p-6'
        }`}
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(215,243,106,0.22), #151713 58%, #070806 100%)',
        }}
      >
        <div
          className={`flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#10120E]/90 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${
            compact ? 'w-full' : 'w-full sm:w-[68%]'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-electricLime">
            <span>KŌRO GENEVA</span>
            <span>CART (2)</span>
          </div>
          <div>
            <p
              className={`font-display font-bold leading-[0.98] tracking-[-0.03em] ${
                compact ? 'text-[26px]' : 'text-[26px] sm:text-[32px]'
              }`}
            >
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
        <div className={phoneBase}>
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
      <div
        className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#331F14] via-[#1B100A] to-[#0D0805] text-[#F8ECDF] ${
          compact ? 'h-[236px] p-4' : 'h-[268px] p-5 sm:h-[304px] sm:p-6'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-between rounded-2xl border border-[#E7B582]/25 bg-[#190F09]/85 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.45)] ${
            compact ? 'w-full' : 'w-full sm:w-[68%]'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] text-[#E7B582]">
            <span>EMBER &amp; OAK</span>
            <span>MENU (2)</span>
          </div>
          <div>
            <p
              className={`font-serif italic leading-[0.94] text-[#F8E1C8] ${
                compact ? 'text-[34px]' : 'text-[36px] sm:text-[42px]'
              }`}
            >
              Small-batch
              <br />
              roastery.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#E7B582] px-3.5 py-1.5 text-[10.5px] font-bold text-[#1B100A]">
              View Menu →
            </span>
          </div>
        </div>
        <div className={phoneBase}>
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
      <div
        className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br from-[#EFE8DC] to-[#D2C3AD] text-[#241F19] ${
          compact ? 'h-[236px] p-4' : 'h-[268px] p-5 sm:h-[304px] sm:p-6'
        }`}
      >
        <div
          className={`flex h-full flex-col justify-between rounded-2xl border border-white/60 bg-white/84 p-4 shadow-[0_24px_48px_rgba(36,31,25,0.2)] ${
            compact ? 'w-full' : 'w-full sm:w-[68%]'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span>NOOR STUDIO</span>
            <span className="opacity-65">PROJECTS</span>
          </div>
          <div>
            <p
              className={`font-serif italic leading-[0.95] ${
                compact ? 'text-[34px]' : 'text-[36px] sm:text-[42px]'
              }`}
            >
              Quiet spaces
              <br />
              built to last.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-[#241F19] px-3.5 py-1.5 text-[10.5px] font-bold text-[#F4EFE6]">
              Book Consult
            </span>
          </div>
        </div>
        <div className={phoneBase}>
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
      className={`relative flex w-full items-center overflow-hidden rounded-[22px] border border-white/15 text-pureWhite ${
        compact ? 'h-[236px] p-4' : 'h-[268px] p-5 sm:h-[304px] sm:p-6'
      }`}
      style={{
        background:
          'radial-gradient(circle at 60% 38%, rgba(215,243,106,0.28), #171A12 62%, #0A0B08 100%)',
      }}
    >
      <div
        className={`flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#10120E]/88 p-4 shadow-[0_24px_48px_rgba(0,0,0,0.5)] ${
          compact ? 'w-full' : 'w-full sm:w-[68%]'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-electricLime">
          <span>PULSE CLUB</span>
          <span>CLASSES</span>
        </div>
        <div>
          <p
            className={`font-display font-bold leading-[0.94] tracking-[-0.04em] ${
              compact ? 'text-[30px]' : 'text-[30px] sm:text-[36px]'
            }`}
          >
            TRAIN
            <br />
            <span className="text-electricLime">HARDER.</span>
          </p>
          <span className="mt-3 inline-flex rounded-full bg-electricLime px-3.5 py-1.5 text-[10.5px] font-extrabold text-ink">
            Free Trial Pass
          </span>
        </div>
      </div>
      <div className={phoneBase}>
        <div className="flex h-full w-full flex-col justify-between rounded-[22px] border-[3px] border-black bg-[#0D0F0B] p-2 text-pureWhite">
          <div>
            <div className="mx-auto h-2.5 w-9 rounded-full bg-black" />
            <p className="mt-2.5 font-mono text-[8px] text-electricLime">SCHEDULE</p>
            <div className="mt-2 space-y-1.5 text-[8.5px]">
              <div className="rounded-lg border border-electricLime/35 bg-electricLime/15 p-1.5">
                HIIT · 6:00 PM
              </div>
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
  const isDesktopLg = useIsDesktopLg();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const reelWrapperRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return SHOWCASE_PROJECTS;
    return SHOWCASE_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const useStickyReel = isDesktopLg && !reducedMotion && visibleProjects.length > 1;
  const maxTranslate = Math.max(0, (visibleProjects.length - 1) * DESKTOP_STEP);

  const { scrollYProgress } = useScroll({
    target: reelWrapperRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });
  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!useStickyReel || visibleProjects.length <= 1) return;
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.round(clamped * (visibleProjects.length - 1));
    setActiveIdx((prev) => (prev === idx ? prev : idx));
  });

  // Reset position when switching category filters
  useEffect(() => {
    setActiveIdx(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [activeCategory, reducedMotion]);

  // Lock body scroll & Escape handler for inspection modal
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

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el || visibleProjects.length === 0) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    const cards = el.querySelectorAll<HTMLElement>('[data-mobile-card]');
    let closestIdx = 0;
    let minDist = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(center - cardCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    });
    setActiveIdx((prev) => (prev === closestIdx ? prev : closestIdx));
  };

  const goToProject = (targetIdx: number) => {
    const clamped = Math.min(visibleProjects.length - 1, Math.max(0, targetIdx));
    if (useStickyReel && reelWrapperRef.current && visibleProjects.length > 1) {
      const rect = reelWrapperRef.current.getBoundingClientRect();
      const topAbs = window.scrollY + rect.top;
      const scrollable = Math.max(0, reelWrapperRef.current.offsetHeight - window.innerHeight);
      const frac = clamped / (visibleProjects.length - 1);
      window.scrollTo({
        top: topAbs + frac * scrollable,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIdx(clamped);
      return;
    }

    const el = mobileTrackRef.current;
    if (el) {
      const card = el.querySelectorAll<HTMLElement>('[data-mobile-card]')[clamped];
      if (card) {
        el.scrollTo({
          left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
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
        title="Web Design, E-Commerce & Clinic Website Portfolio | JUNXION"
        description="Explore fast mobile-first website concepts across clinics, Shopify e-commerce, hospitality, interiors, and fitness built by JUNXION Digital Studio in Gujranwala."
        canonicalPath="/portfolio"
        jsonLd={PORTFOLIO_SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        {/* 1. DRAMATIC DARK THEATER HERO — Clear What We Do, Who It's For, Dual CTAs & Honest Proof */}
        <section
          aria-labelledby="portfolio-hero-heading"
          className="relative overflow-hidden bg-ink pb-14 pt-10 text-pureWhite sm:pb-16 sm:pt-14 lg:min-h-[82svh] lg:flex lg:items-center lg:py-16"
        >
          <div
            aria-hidden="true"
            className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[8%] top-[14%] h-[460px] w-[460px] rounded-full bg-electricLime/[0.15] blur-[125px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[2%] bottom-[6%] h-[340px] w-[340px] rounded-full bg-[#68CFC2]/[0.12] blur-[120px]"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            {/* LEFT: Clear Positioning + Strong Dual CTAs + Honest Trust Signals */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-xl">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.9)]"
                />
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-pureWhite/90">
                  Portfolio · Websites, Stores &amp; SEO
                </span>
              </div>

              <h1
                id="portfolio-hero-heading"
                className="mt-5 font-display font-bold tracking-[-0.038em] text-pureWhite"
                style={{ fontSize: 'clamp(2.45rem, 5.4vw, 4.55rem)', lineHeight: 1.01 }}
              >
                <HeroLineRise delay={0.04}>Websites, stores</HeroLineRise>
                <HeroLineRise delay={0.12}>&amp; SEO built for</HeroLineRise>
                <HeroLineRise delay={0.2}>
                  <span className="font-serif font-normal italic tracking-[-0.015em] text-electricLime underline decoration-electricLime/65 decoration-2 underline-offset-[7px]">
                    growing brands.
                  </span>
                </HeroLineRise>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-pureWhite/76 sm:text-lg">
                Preview how we design fast, mobile-first digital experiences for{' '}
                <span className="font-semibold text-pureWhite">
                  clinics, online stores, cafés, gyms, and local businesses
                </span>{' '}
                — built to turn visitors into direct WhatsApp inquiries.
              </p>

              {/* Strong Dual Hero CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'portfolio_hero' })}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-electricLime px-7 py-3 text-sm font-bold text-ink shadow-[0_0_32px_rgba(215,243,106,0.3)] transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'portfolio_hero' })}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-pureWhite backdrop-blur-xl transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href="#portfolio-reel"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/68 transition-colors hover:text-electricLime"
                >
                  <span>Explore work</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Honest Trust & Proof Signals (Zero Fabricated Reviews/Stats) */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/12 pt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2.5">
                {[
                  'Booking new projects',
                  'Fixed written quote in 24h',
                  '5 interactive concept builds',
                  '100% code & domain ownership',
                ].map((signal) => (
                  <span
                    key={signal}
                    className="inline-flex items-center gap-2 text-xs font-medium text-pureWhite/80"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-electricLime"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <span>{signal}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* RIGHT: Eye-Catching Layered 3D Floating Preview Collage */}
            <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
              <div className="relative h-[340px] sm:h-[420px]">
                {/* Back Card — Kōro Watches */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 20, rotate: -6 }}
                  animate={{ opacity: 1, y: 0, rotate: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.6, ease: JUNXION_EASE }}
                  className="absolute left-0 top-6 w-[76%] rounded-[24px] border border-white/15 bg-gradient-to-br from-[#23271E] via-[#121410] to-[#080907] p-5 shadow-[0_32px_70px_rgba(0,0,0,0.78)]"
                >
                  <div className="flex items-center justify-between font-mono text-[9.5px] text-electricLime">
                    <span>KŌRO WATCHES</span>
                    <span>E-COMMERCE</span>
                  </div>
                  <p className="mt-6 font-display text-2xl font-bold leading-tight text-warmCanvas sm:text-3xl">
                    Obsidian
                    <br />
                    Series 04
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-pureWhite/68">Rs. 24,500</p>
                  <span className="mt-4 inline-flex rounded-full bg-electricLime px-3 py-1 text-[10px] font-bold text-ink">
                    Add to Bag
                  </span>
                </motion.div>

                {/* Front Card — Sola Dental (crisp mint contrast pop!) */}
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 26, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 4 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : 0.12,
                    ease: JUNXION_EASE,
                  }}
                  className="absolute bottom-6 right-0 w-[76%] rounded-[24px] border border-white/70 bg-gradient-to-br from-[#EFF9F7] to-[#BEE2DC] p-5 text-[#0D2B27] shadow-[0_38px_84px_rgba(0,0,0,0.75)]"
                >
                  <div className="flex items-center justify-between font-mono text-[9.5px] font-bold">
                    <span>SOLA DENTAL</span>
                    <span>CONCEPT</span>
                  </div>
                  <p className="mt-5 font-display text-2xl font-bold leading-tight sm:text-3xl">
                    Modern care.
                    <br />
                    Gentle smiles.
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#0D2B27] px-3 py-1.5 text-[10px] font-bold text-white">
                      Book Tue 4:30 PM
                    </span>
                    <span className="rounded-full bg-[#14B866]/18 px-2.5 py-1 text-[9.5px] font-bold text-[#0A6E3C]">
                      WhatsApp ✓
                    </span>
                  </div>
                </motion.div>

                {/* Floating Lime Badge */}
                <a
                  href="#portfolio-reel"
                  className="absolute -bottom-1 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-electricLime/50 bg-ink/92 px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-electricLime backdrop-blur-xl shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition-colors hover:bg-electricLime hover:text-ink"
                >
                  <span>5 Live Concepts</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. COMPACT WARM CREAM FILTER & OVERVIEW BAR (Color & Height Rhythm Variation) */}
        <section
          id="portfolio-reel"
          aria-label="Filter showcase projects"
          className="scroll-mt-[60px] border-y border-ink/10 bg-warmCanvas py-5 text-ink sm:py-6"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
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
                    className={`relative z-10 inline-flex min-h-[38px] items-center rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                      isActive
                        ? 'border-ink text-electricLime'
                        : 'border-ink/15 bg-pureWhite text-ink/75 hover:border-ink/45 hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-category-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                      />
                    )}
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/60">
              {useStickyReel
                ? 'Scroll down smoothly to glide through projects ↓'
                : 'Swipe left or right to browse concepts →'}
            </p>
          </div>
        </section>

        {/* 3. SCROLL-DRIVEN HORIZONTAL REEL WITH CENTER-CARD SPOTLIGHT */}
        <section
          ref={reelWrapperRef}
          aria-label="Featured portfolio showcase reel"
          className="relative bg-ink text-pureWhite"
          style={
            useStickyReel
              ? { height: `${Math.max(visibleProjects.length, 2) * 72 + 100}vh` }
              : undefined
          }
        >
          <div
            className={
              useStickyReel
                ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[60px]'
                : 'overflow-hidden py-14 sm:py-16'
            }
          >
            {/* Ambient glows behind frosted glass */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] top-1/3 h-[420px] w-[420px] rounded-full bg-[#68CFC2]/15 blur-[130px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[52%] top-1/4 h-[460px] w-[460px] rounded-full bg-electricLime/16 blur-[140px]"
            />

            {/* DESKTOP (≥1024px, non-reduced-motion): Scroll-driven centered horizontal track */}
            {useStickyReel ? (
              <div className="relative z-10 w-full overflow-hidden py-6">
                <motion.div
                  style={{
                    x: trackX,
                    paddingLeft: `calc(50% - ${DESKTOP_CARD_W / 2}px)`,
                    paddingRight: `calc(50% - ${DESKTOP_CARD_W / 2}px)`,
                    gap: `${DESKTOP_CARD_GAP}px`,
                  }}
                  className="flex w-max items-stretch will-change-transform"
                >
                  {visibleProjects.map((project, idx) => {
                    const isFocus = idx === activeIdx;
                    return (
                      <motion.article
                        key={project.id}
                        animate={{
                          scale: isFocus ? 1.03 : 0.92,
                          opacity: isFocus ? 1 : 0.48,
                        }}
                        transition={{ duration: 0.35, ease: JUNXION_EASE }}
                        style={{ width: `${DESKTOP_CARD_W}px` }}
                        onClick={() => !isFocus && goToProject(idx)}
                        className={`flex shrink-0 flex-col justify-between rounded-[32px] border p-6 backdrop-blur-2xl will-change-transform ${
                          isFocus
                            ? 'cursor-default border-electricLime/65 bg-gradient-to-br from-white/[0.12] to-white/[0.03] shadow-[0_42px_96px_rgba(0,0,0,0.88),0_0_58px_-14px_rgba(215,243,106,0.38)]'
                            : 'cursor-pointer border-white/15 bg-gradient-to-br from-white/[0.07] to-white/[0.02] shadow-[0_24px_56px_rgba(0,0,0,0.65)] hover:opacity-75'
                        }`}
                      >
                        <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                          <span className={isFocus ? 'text-electricLime' : 'text-pureWhite/65'}>
                            {project.num} · {project.categoryLabel}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[9.5px] ${
                              isFocus
                                ? 'border-electricLime/45 bg-black/45 text-electricLime'
                                : 'border-white/20 bg-black/40 text-pureWhite/70'
                            }`}
                          >
                            Concept
                          </span>
                        </div>

                        <DualDevicePreview project={project} parallaxActive={isFocus} />

                        <div className="mt-5 flex items-center justify-between gap-4">
                          <div className="min-w-0">
                            <h2 className="font-display text-[28px] font-bold tracking-tight text-pureWhite">
                              {project.title}
                            </h2>
                            <p className="mt-1 text-[13px] text-pureWhite/68">
                              {project.subtitle}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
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
                </motion.div>
              </div>
            ) : (
              /* MOBILE (<1024px) OR reduced-motion / single-item: Native snap-center swipe carousel */
              <div
                ref={mobileTrackRef}
                onScroll={handleMobileScroll}
                className="no-scrollbar relative z-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[calc(50%-min(43vw,180px))] py-4"
                style={{ scrollbarWidth: 'none' }}
              >
                {visibleProjects.map((project, idx) => {
                  const isFocus = idx === activeIdx;
                  return (
                    <article
                      key={project.id}
                      data-mobile-card
                      className={`flex w-[86vw] max-w-[360px] shrink-0 snap-center flex-col justify-between rounded-[28px] border p-5 backdrop-blur-2xl transition-[transform,opacity,border-color,box-shadow] duration-300 ease-out will-change-transform ${
                        isFocus
                          ? 'scale-100 opacity-100 border-electricLime/60 bg-gradient-to-br from-white/[0.11] to-white/[0.03] shadow-[0_30px_68px_rgba(0,0,0,0.8),0_0_38px_-14px_rgba(215,243,106,0.34)]'
                          : 'scale-[0.94] opacity-60 border-white/15 bg-gradient-to-br from-white/[0.06] to-white/[0.02]'
                      }`}
                    >
                      <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span className={isFocus ? 'text-electricLime' : 'text-pureWhite/65'}>
                          {project.num} · {project.categoryLabel}
                        </span>
                        <span className="rounded-full border border-electricLime/40 bg-black/40 px-2.5 py-0.5 text-[9px] text-electricLime">
                          Concept
                        </span>
                      </div>

                      <DualDevicePreview project={project} />

                      <div className="mt-4">
                        <h2 className="font-display text-2xl font-bold tracking-tight text-pureWhite">
                          {project.title}
                        </h2>
                        <p className="mt-1 text-xs text-pureWhite/68">{project.subtitle}</p>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-electricLime px-5 py-2.5 text-xs font-bold text-ink transition-colors hover:bg-pureWhite"
                        >
                          <span>Open Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Shared Synced Progress Rail + Controls */}
            <div className="relative z-10 mx-auto mt-5 flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-electricLime">
                {currentProject ? `${currentProject.num} — ${currentProject.title}` : '00'}
              </span>

              <div className="hidden h-[3px] max-w-xl flex-1 overflow-hidden rounded-full bg-white/15 sm:block">
                <div
                  className="h-full origin-left rounded-full bg-electricLime shadow-[0_0_12px_rgba(215,243,106,0.75)] transition-[width] duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  disabled={activeIdx <= 0}
                  onClick={() => goToProject(activeIdx - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-[11px] text-pureWhite/70 tabular-nums">
                  {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(visibleProjects.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  aria-label="Next project"
                  disabled={activeIdx >= visibleProjects.length - 1}
                  onClick={() => goToProject(activeIdx + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="relative z-10 mx-auto mt-3 max-w-7xl px-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-pureWhite/42 sm:px-6 lg:px-8">
              Studio concepts previewing layout &amp; craft — real client launches replace these slots as they go live.
            </p>
          </div>
        </section>

        {/* 4. WARM CREAM ASYMMETRIC SPLIT — What Every Build Delivers */}
        <section className="relative bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/55">
                — What you get
              </p>
              <h2
                className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1.06 }}
              >
                Built to look sharp &amp;{' '}
                <span className="font-serif font-normal italic">win inquiries.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink/72 sm:text-base">
                Good design isn&apos;t decoration — it gives local and global buyers instant trust
                on their phone and makes contacting you effortless.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 bg-pureWhite px-5 py-2.5 text-xs font-bold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-electricLime"
              >
                <span>Explore all 6 services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
              {VALUE_ROWS.map(({ num, icon: Icon, title, body }) => (
                <div key={num} className="flex items-start gap-4 py-6 sm:gap-6 sm:py-7">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-electricLime">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold text-ink/45">{num}</span>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
                      {body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. COMPACT OBSIDIAN FAQ BAND (Contrast & Height Rhythm) */}
        <section className="relative bg-ink py-14 text-pureWhite sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
                — Quick answers
              </p>
              <h2
                className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', lineHeight: 1.08 }}
              >
                Before you ask.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-pureWhite/65">
                Straight answers about these concept previews, platforms, and ownership.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {PORTFOLIO_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-electricLime/50 bg-electricLime/[0.07]'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-bold text-pureWhite sm:text-base">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          isOpen ? 'bg-electricLime text-ink' : 'bg-white/10 text-pureWhite'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-4 text-sm leading-relaxed text-pureWhite/74">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. TALLER ROUNDED HIGH-CONVERTING CTA SECTION */}
        <section
          aria-labelledby="portfolio-cta-heading"
          className="relative bg-warmCanvas py-14 text-ink sm:py-20 lg:py-24"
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

              <DualDevicePreview project={selectedProject} compact parallaxActive />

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
