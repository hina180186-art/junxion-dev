import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Globe,
  Menu,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ElasticLink } from './ui/ElasticButton';
import { JUNXION_EASE, ReadingProgressBar, useReducedMotion } from './MotionPrimitives';
import { getWhatsappUrl } from '../config/site';
import { trackEvent } from '../lib/analytics';

interface MegaItem {
  label: string;
  desc: string;
  to: string;
  icon: LucideIcon;
  badge?: string;
  highlight?: boolean;
}

const CORE_SERVICES: MegaItem[] = [
  {
    label: 'Custom-Coded Websites',
    desc: 'Fast React & TypeScript sites built from scratch.',
    to: '/services/custom-websites',
    icon: Code2,
    badge: 'TOP',
    highlight: true,
  },
  {
    label: 'SEO & Google Growth',
    desc: 'Rank higher and attract steady organic customers.',
    to: '/services/seo-google-growth',
    icon: Search,
    badge: 'GROWTH',
    highlight: true,
  },
  {
    label: 'WordPress Websites',
    desc: 'Easy-to-manage business sites you can edit anytime.',
    to: '/services/wordpress-websites',
    icon: Globe,
  },
  {
    label: 'Shopify Stores',
    desc: 'Mobile-first online shops designed to convert orders.',
    to: '/services/shopify-stores',
    icon: ShoppingBag,
  },
];

const CREATIVE_SERVICES: MegaItem[] = [
  {
    label: 'AI UGC Ads',
    desc: 'Scroll-stopping video ad creatives for social campaigns.',
    to: '/services/ai-ugc-ads',
    icon: Sparkles,
  },
  {
    label: 'Logo Design',
    desc: 'Sharp, memorable brand mark ready for web & print.',
    to: '/services/branding-logo',
    icon: Palette,
  },
];

const MEGA_COLUMNS = [
  { heading: 'Core Focus · Websites & SEO', items: CORE_SERVICES },
  { heading: 'Creative & Ads', items: CREATIVE_SERVICES },
] as const;

const SIMPLE_LINKS = [
  { label: 'Portfolio', path: '/portfolio', aliases: ['/portfolio', '/work'] },
  { label: 'Studio', path: '/studio', aliases: ['/studio', '/about'] },
  { label: 'Contact', path: '/contact', aliases: ['/contact'] },
] as const;

/**
 * Renders the unmodified official BrandLogo asset with a pixel-exact Electric Lime
 * trailing period dot overlay on dark surfaces (measured from 691x102 junxion-logo.png).
 */
function NavbarWordmark({
  darkSurface,
  className = 'h-[14px] min-[400px]:h-[16px] sm:h-[17px] w-auto',
}: {
  darkSurface: boolean;
  className?: string;
}) {
  if (!darkSurface) {
    return <BrandLogo variant="dark" className={className} />;
  }

  return (
    <span className="relative inline-flex items-center">
      <BrandLogo variant="light" className={className} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-electricLime"
        style={{
          WebkitMaskImage: "url('/images/junxion-logo.png')",
          maskImage: "url('/images/junxion-logo.png')",
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          clipPath: 'inset(64% 0% 0% 94.5%)',
        }}
      />
    </span>
  );
}

export function Navbar() {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const megaContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const mobileOpen = openPathname === location.pathname;
  const darkSurface =
    location.pathname === '/' ||
    location.pathname === '/portfolio' ||
    location.pathname === '/work' ||
    location.pathname.startsWith('/work/') ||
    location.pathname === '/services' ||
    location.pathname.startsWith('/services/') ||
    location.pathname === '/studio' ||
    location.pathname === '/about' ||
    location.pathname === '/guides' ||
    location.pathname.startsWith('/guides/') ||
    location.pathname === '/contact';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setOpenPathname(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaContainerRef.current && !megaContainerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const setMobileOpen = (open: boolean) => {
    setOpenPathname(open ? location.pathname : null);
    if (!open) setMobileServicesOpen(false);
  };

  const openMega = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 160);
  };

  const isNavActive = (aliases: readonly string[]) =>
    aliases.some(
      (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    );

  const whatsappHref = getWhatsappUrl(
    `Hi JUNXION, we're not sure which platform fits our budget. Can you guide us?`
  );

  const headerPillClasses = darkSurface
    ? 'bg-[#141512]/80 border-b border-white/[0.07] border-t-transparent border-x-transparent shadow-[0_12px_36px_-18px_rgba(0,0,0,0.55)]'
    : 'bg-warmCanvas/90 border-b border-borderNeutral border-t-transparent border-x-transparent shadow-[0_10px_28px_-16px_rgba(20,21,18,0.14)]';

  const linkClass = (active: boolean) =>
    darkSurface
      ? active
        ? 'text-ink bg-electricLime font-semibold'
        : 'text-pureWhite/85 hover:text-pureWhite hover:bg-white/[0.08]'
      : active
      ? 'text-pureWhite bg-ink font-semibold'
      : 'text-ink/80 hover:text-ink hover:bg-borderNeutral/55';

  return (
    <>
      <ReadingProgressBar />
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 backdrop-blur-xl border ${headerPillClasses} ${
          scrolled ? 'py-0' : 'py-0'
        }`}
      >
        <div
          className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 lg:px-8"
        >
          {/* Logo */}
          <Link
            to="/"
            aria-label="JUNXION Home"
            className={`shrink-0 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 ${
              darkSurface ? 'focus-visible:ring-electricLime' : 'focus-visible:ring-ink'
            }`}
          >
            <NavbarWordmark darkSurface={darkSurface} />
          </Link>

          {/* Desktop Center Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <NavLink
              to="/portfolio"
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                isNavActive(['/portfolio', '/work'])
                  ? darkSurface
                    ? 'text-ink font-semibold'
                    : 'text-pureWhite font-semibold'
                  : darkSurface
                  ? 'text-pureWhite/85 hover:text-pureWhite hover:bg-white/[0.08]'
                  : 'text-ink/80 hover:text-ink hover:bg-borderNeutral/55'
              }`}
            >
              {isNavActive(['/portfolio', '/work']) && (
                <motion.span
                  layoutId="navbar-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className={`absolute inset-0 -z-10 rounded-full ${
                    darkSurface ? 'bg-electricLime' : 'bg-ink'
                  }`}
                />
              )}
              Portfolio
            </NavLink>

            {/* Services Mega-Dropdown Trigger */}
            <div
              ref={megaContainerRef}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              className="relative"
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${linkClass(
                  isNavActive(['/services']) || megaOpen
                )}`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {megaOpen && (
                  <motion.div
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2, ease: JUNXION_EASE }}
                    style={{ backgroundColor: 'rgba(20, 21, 18, 0.96)' }}
                    className="fixed inset-x-0 top-[68px] z-[60] mx-auto w-[820px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[26px] border border-white/15 bg-[#141611]/95 text-pureWhite shadow-[0_36px_96px_-20px_rgba(0,0,0,0.88),0_0_50px_-24px_rgba(215,243,106,0.25)] backdrop-blur-2xl"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 right-0 h-44 w-64 rounded-full bg-electricLime/[0.12] blur-3xl"
                    />
                    <div className="relative grid grid-cols-12">
                      {/* Primary Focus: Website Development & SEO */}
                      <div className="col-span-8 border-r border-white/10 p-6">
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-electricLime">
                            Core Focus · Websites &amp; SEO
                          </p>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-pureWhite/45">
                            4 Primary Services
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {CORE_SERVICES.map(({ label, desc, to, icon: Icon, badge, highlight }) => (
                            <Link
                              key={label}
                              to={to}
                              onClick={() => setMegaOpen(false)}
                              className={`group flex items-start gap-3 rounded-2xl border p-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                                highlight
                                  ? 'border-electricLime/40 bg-gradient-to-br from-electricLime/[0.11] to-white/[0.03] hover:border-electricLime/75'
                                  : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                                  highlight
                                    ? 'border-electricLime bg-electricLime text-ink'
                                    : 'border-electricLime/30 bg-electricLime/10 text-electricLime group-hover:bg-electricLime group-hover:text-ink'
                                }`}
                              >
                                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                              </span>
                              <span className="min-w-0">
                                <span className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-bold leading-snug text-pureWhite group-hover:text-electricLime">
                                  <span>{label}</span>
                                  {badge && (
                                    <span className="rounded-full bg-electricLime px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.06em] text-ink">
                                      {badge}
                                    </span>
                                  )}
                                </span>
                                <span className="mt-1 block text-xs leading-snug text-pureWhite/62">
                                  {desc}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Secondary: Creative & Ads */}
                      <div className="col-span-4 flex flex-col justify-between bg-white/[0.02] p-6">
                        <div>
                          <p className="mb-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-pureWhite/65">
                            Creative &amp; Ads
                          </p>
                          <div className="space-y-3">
                            {CREATIVE_SERVICES.map(({ label, desc, to, icon: Icon }) => (
                              <Link
                                key={label}
                                to={to}
                                onClick={() => setMegaOpen(false)}
                                className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-electricLime/45 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                              >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-electricLime/30 bg-electricLime/10 text-electricLime transition-colors group-hover:bg-electricLime group-hover:text-ink">
                                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13.5px] font-bold leading-snug text-pureWhite group-hover:text-electricLime">
                                    {label}
                                  </span>
                                  <span className="mt-1 block text-xs leading-snug text-pureWhite/62">
                                    {desc}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 rounded-2xl border border-dashed border-electricLime/35 bg-electricLime/[0.05] p-3 text-[11.5px] leading-snug text-pureWhite/72">
                          <span className="font-semibold text-electricLime">Why only 6?</span>{' '}
                          Clear focus means faster launches, stronger craft, and zero fluff.
                        </div>
                      </div>
                    </div>

                    <div className="relative flex items-center justify-between gap-4 border-t border-white/10 bg-black/25 px-6 py-3.5">
                      <p className="text-xs sm:text-[13px] text-pureWhite/78">
                        Not sure whether you need Custom Code, WordPress, Shopify, or SEO first?
                      </p>
                      <div className="flex items-center gap-4 shrink-0">
                        <Link
                          to="/services"
                          onClick={() => setMegaOpen(false)}
                          className="text-xs font-semibold text-pureWhite/75 underline decoration-white/30 underline-offset-4 hover:text-pureWhite"
                        >
                          All Services
                        </Link>
                        {whatsappHref && (
                          <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => {
                              trackEvent('cta_whatsapp', { location: 'navbar_mega_menu' });
                              setMegaOpen(false);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/45 bg-electricLime/15 px-3.5 py-1.5 text-xs font-semibold text-electricLime transition-colors hover:bg-electricLime hover:text-ink"
                          >
                            <span>Chat on WhatsApp</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {SIMPLE_LINKS.slice(1).map((item) => {
              const active = isNavActive(item.aliases);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                    active
                      ? darkSurface
                        ? 'text-ink font-semibold'
                        : 'text-pureWhite font-semibold'
                      : darkSurface
                      ? 'text-pureWhite/85 hover:text-pureWhite hover:bg-white/[0.08]'
                      : 'text-ink/80 hover:text-ink hover:bg-borderNeutral/55'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        darkSurface ? 'bg-electricLime' : 'bg-ink'
                      }`}
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <ElasticLink
              to="/contact"
              tone="lime"
              size="sm"
              onClick={() => trackEvent('cta_start_project', { location: 'navbar_desktop' })}
              className="!min-h-[38px] px-4 py-2 text-xs font-semibold"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </ElasticLink>
          </div>

          {/* Mobile Compact Controls (single 60-68px row down to 360px) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              to="/contact"
              onClick={() => trackEvent('cta_start_project', { location: 'navbar_mobile_pill' })}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-full bg-electricLime px-3 sm:px-3.5 text-[11px] sm:text-xs font-semibold text-ink whitespace-nowrap border border-electricLime/80 hover:bg-pureWhite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                darkSurface
                  ? 'border-white/15 bg-white/[0.08] text-pureWhite hover:border-electricLime/50'
                  : 'border-borderNeutral bg-pureWhite text-ink hover:border-ink'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Spacer for non-home routes so fixed compact 60px navbar never overlaps top headings */}
      {location.pathname !== '/' && (
        <div
          aria-hidden="true"
          className={`h-[60px] shrink-0 ${darkSurface ? 'bg-ink' : 'bg-warmCanvas'}`}
        />
      )}

      {/* Mobile Frosted-Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ink/95 p-5 sm:p-6 text-pureWhite backdrop-blur-2xl lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label="JUNXION Home">
                  <NavbarWordmark darkSurface className="h-[19px] w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-pureWhite"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-2" aria-label="Mobile Navigation">
                <NavLink
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[52px] items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-bold tracking-[-0.02em] transition-colors ${
                      isActive ? 'bg-electricLime text-ink' : 'text-pureWhite hover:bg-white/[0.06]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>Home</span>
                      <ArrowUpRight
                        className={`h-5 w-5 ${isActive ? 'text-ink' : 'text-electricLime'}`}
                        strokeWidth={1.75}
                      />
                    </>
                  )}
                </NavLink>

                <NavLink
                  to="/portfolio"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[52px] items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-bold tracking-[-0.02em] transition-colors ${
                      isActive || location.pathname === '/work'
                        ? 'bg-electricLime text-ink'
                        : 'text-pureWhite hover:bg-white/[0.06]'
                    }`
                  }
                >
                  <span>Portfolio</span>
                  <ArrowUpRight className="h-5 w-5 text-electricLime" strokeWidth={1.75} />
                </NavLink>

                {/* Expandable Services Accordion (streamlined 6 services) */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.04]">
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex min-h-[52px] w-full items-center justify-between px-4 py-3 font-display text-xl font-bold tracking-[-0.02em] text-pureWhite"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`h-5 w-5 text-electricLime transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.24, ease: JUNXION_EASE }}
                        className="overflow-hidden border-t border-white/10"
                      >
                        <div className="space-y-4 p-4">
                          {MEGA_COLUMNS.map((col) => (
                            <div key={col.heading} className="space-y-1.5">
                              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electricLime/90">
                                {col.heading}
                              </p>
                              <ul className="space-y-1">
                                {col.items.map(({ label, to }) => (
                                  <li key={label}>
                                    <Link
                                      to={to}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-pureWhite/85 hover:bg-white/[0.06] hover:text-electricLime"
                                    >
                                      <span>{label}</span>
                                      <ArrowRight className="h-3.5 w-3.5 text-electricLime/80" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <Link
                            to="/services"
                            onClick={() => setMobileOpen(false)}
                            className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold text-electricLime underline underline-offset-4"
                          >
                            <span>View All Services</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {SIMPLE_LINKS.slice(1).map((item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.06 + idx * 0.04,
                      duration: reducedMotion ? 0 : 0.22,
                      ease: JUNXION_EASE,
                    }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[52px] items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-bold tracking-[-0.02em] transition-colors ${
                          isActive
                            ? 'bg-electricLime text-ink'
                            : 'text-pureWhite hover:bg-white/[0.06]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <ArrowUpRight
                            className={`h-5 w-5 ${isActive ? 'text-ink' : 'text-electricLime'}`}
                            strokeWidth={1.75}
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
              <Link
                to="/contact"
                onClick={() => {
                  trackEvent('cta_start_project', { location: 'navbar_mobile' });
                  setMobileOpen(false);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-base font-semibold text-ink hover:bg-pureWhite transition-colors"
              >
                <span>Get Free Quote</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'navbar_mobile' })}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-base font-semibold text-pureWhite hover:border-electricLime/50 hover:text-electricLime transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-electricLime" strokeWidth={2} />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
