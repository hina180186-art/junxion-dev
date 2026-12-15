import { useEffect, useState, MouseEvent as ReactMouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { JUNXION_EASE, useDesktopFinePointer, useReducedMotion } from './MotionPrimitives';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

const NAV_LINKS = [
  { label: 'Work', path: '/work', aliases: ['/work'] },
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
        className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#B54D28] hover:bg-[#9E3F1E] active:scale-[0.98] text-[#FAF8F3] text-sm font-semibold transition-colors duration-200 shadow-[0_10px_28px_-8px_rgba(181,77,40,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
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
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const mobileOpen = openPathname === location.pathname;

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
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );
  const { availability } = SITE_CONFIG;
  const statusText = availability.acceptingProjects
    ? availability.badgeLabel
    : availability.unavailableLabel;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/85 backdrop-blur-xl border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="JUNXION Digital Studio Home"
            className="shrink-0 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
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
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28] ${
                    active ? 'text-[#161513] font-semibold' : 'text-[#66615A] hover:text-[#161513]'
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
                      className="absolute inset-0 rounded-full bg-[#F2EDE2]/75 -z-20"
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
                      className="absolute inset-0 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] -z-10"
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {availability.showIndicator && (
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border font-mono text-xs uppercase tracking-[0.12em] font-medium ${
                  availability.acceptingProjects
                    ? 'bg-[#E6F0EC] border-[#123C2D]/15 text-[#123C2D]'
                    : 'bg-[#F2EDE2] border-[#E6E0D4] text-[#66615A]'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    availability.acceptingProjects ? 'bg-[#123C2D]' : 'bg-[#66615A]'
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E6E0D4] text-[#161513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Solid Obsidian Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0B0F0D] text-[#FAF8F3] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label="JUNXION Home">
                  <BrandLogo variant="light" className="h-5 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#FAF8F3]"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {availability.showIndicator && (
                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 font-mono text-xs uppercase tracking-[0.14em] text-[#D4B996]">
                    <span
                      className={`w-2 h-2 rounded-full ring-2 ring-[#D4B996]/40 ${
                        availability.acceptingProjects ? 'bg-[#123C2D]' : 'bg-[#66615A]'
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
                        `flex items-center justify-between min-h-[52px] px-4 py-3 rounded-2xl text-2xl font-bold tracking-[-0.03em] transition-colors ${
                          isActive
                            ? 'bg-[#B54D28] text-[#FAF8F3]'
                            : 'text-[#FAF8F3]/85 hover:bg-white/[0.06]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-5 h-5 text-[#D4B996]" strokeWidth={1.5} />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B54D28] hover:bg-[#9E3F1E] text-[#FAF8F3] text-base font-semibold transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-[#FAF8F3] text-base font-semibold transition-colors"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4B996]" strokeWidth={1.75} />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
