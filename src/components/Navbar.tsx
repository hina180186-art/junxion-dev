import { useEffect, useState, MouseEvent as ReactMouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { JUNXION_EASE, useDesktopFinePointer, useReducedMotion } from './MotionPrimitives';
import { ScrollProgress } from '../lib/motion';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';
import { isWorkVisible } from '../data/work';

const NAV_LINKS = [
  ...(isWorkVisible ? [{ label: 'Work', path: '/work', aliases: ['/work'] }] : []),
  { label: 'Services', path: '/services', aliases: ['/services'] },
  { label: 'Studio', path: '/studio', aliases: ['/studio', '/about'] },
  { label: 'Contact', path: '/contact', aliases: ['/contact'] },
];

function MagneticNavCta({ to }: { to: string }) {
  const magneticActive = useDesktopFinePointer();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20 });

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!magneticActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, dx * 0.16)));
    rawY.set(Math.max(-5, Math.min(5, dy * 0.16)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={magneticActive ? { x, y } : undefined}
    >
      <Link
        to={to}
        onClick={() => trackEvent('cta_start_project', { location: 'navbar_desktop' })}
        className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#141512] hover:bg-[#D7F36A] active:scale-[0.98] text-[#FFFFFF] hover:text-[#141512] border border-[#141512] text-sm font-semibold transition-colors duration-200 shadow-[0_10px_28px_-8px_rgba(20,21,18,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141512] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1E9]"
      >
        <span>Start a Project</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}

export function Navbar() {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const mobileOpen = openPathname === location.pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const setMobileOpen = (open: boolean) => {
    setOpenPathname(open ? location.pathname : null);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isNavActive = (aliases: string[]) =>
    aliases.some(
      (prefix) => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`)
    );

  const whatsappHref = getWhatsappUrl(
    `Hi JUNXION, we'd like to discuss a project.`
  );
  const { availability } = SITE_CONFIG;
  const statusText = availability.acceptingProjects
    ? availability.badgeLabel
    : availability.unavailableLabel;

  return (
    <>
      <ScrollProgress />
      <header
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled
            ? 'bg-warmCanvas/95 backdrop-blur-xl border-b border-borderNeutral shadow-[0_6px_20px_-14px_rgba(20,21,18,0.18)]'
            : 'bg-warmCanvas/95 backdrop-blur-md border-b border-borderNeutral/80'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-[height] duration-200 ${
            scrolled ? 'h-16' : 'h-16 sm:h-[76px]'
          }`}
        >
          <Link
            to="/"
            aria-label="JUNXION Home"
            className="shrink-0 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141512]"
          >
            <BrandLogo variant="dark" className="h-5 sm:h-[22px] w-auto" />
          </Link>

          <nav
            onMouseLeave={() => setHoveredPath(null)}
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.aliases);
              const isHovered = hoveredPath === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141512] ${
                    active ? 'text-[#141512] font-semibold' : 'text-[#272922] hover:text-[#141512]'
                  }`}
                >
                  {isHovered && !active && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 400, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#DDDAD0]/50 -z-20"
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#FFFFFF] border border-[#DDDAD0] -z-10"
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {availability.showIndicator && (
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#DDDAD0] text-xs font-medium uppercase tracking-[0.12em] text-[#141512]">
                <span
                  className={`w-2.5 h-2.5 rounded-full border border-[#141512] ${
                    availability.acceptingProjects ? 'bg-[#D7F36A]' : 'bg-[#A9A99F]'
                  }`}
                  aria-hidden="true"
                />
                <span>{statusText}</span>
              </span>
            )}

            <MagneticNavCta to="/contact" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#DDDAD0] text-[#141512] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141512]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Ink Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#141512] text-[#FFFFFF] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#272922]">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label="JUNXION Home">
                  <BrandLogo variant="light" className="h-5 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-11 h-11 rounded-full bg-[#272922] border border-[#FFFFFF]/15 flex items-center justify-center text-[#FFFFFF]"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {availability.showIndicator && (
                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#272922] border border-[#FFFFFF]/15 text-xs uppercase tracking-[0.14em] text-[#FFFFFF]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        availability.acceptingProjects ? 'bg-[#D7F36A]' : 'bg-[#A9A99F]'
                      }`}
                    />
                    <span>{statusText}</span>
                  </span>
                </div>
              )}

              <nav className="mt-6 flex flex-col gap-3" aria-label="Mobile Navigation">
                {[{ label: 'Home', path: '/' }, ...NAV_LINKS].map((item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reducedMotion ? 0 : 0.04 + idx * 0.04,
                      duration: reducedMotion ? 0 : 0.24,
                      ease: JUNXION_EASE,
                    }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center justify-between min-h-[52px] px-4 py-3 rounded-2xl font-display text-2xl font-bold tracking-[-0.03em] transition-colors ${
                          isActive
                            ? 'bg-[#D7F36A] text-[#141512]'
                            : 'text-[#FFFFFF] hover:bg-[#272922]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <ArrowUpRight
                            className={`w-5 h-5 ${isActive ? 'text-[#141512]' : 'text-[#D7F36A]'}`}
                            strokeWidth={1.75}
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#272922] space-y-3">
              <Link
                to="/contact"
                onClick={() => {
                  trackEvent('cta_start_project', { location: 'navbar_mobile' });
                  setMobileOpen(false);
                }}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D7F36A] hover:bg-[#FFFFFF] text-[#141512] text-base font-semibold transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'navbar_mobile' })}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#272922] hover:bg-[#FFFFFF]/15 border border-[#FFFFFF]/15 text-[#FFFFFF] text-base font-semibold transition-colors"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D7F36A]" strokeWidth={1.75} />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
