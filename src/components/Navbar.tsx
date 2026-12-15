import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { JUNXION_EASE, useReducedMotion } from './MotionPrimitives';
import { Button } from './ui/Button';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

const NAV_LINKS = [
  { label: 'Work', path: '/work', aliases: ['/work'] },
  { label: 'Services', path: '/services', aliases: ['/services'] },
  { label: 'Studio', path: '/studio', aliases: ['/studio', '/about'] },
  { label: 'Contact', path: '/contact', aliases: ['/contact'] },
];

export function Navbar() {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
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

  return (
    <>
      {/* Glass Zone 1: Sticky Top Navbar */}
      <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/[0.84] backdrop-blur-md border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="JUNXION Digital Studio Home"
            className="shrink-0 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
          >
            <Logo variant="dark" showStudioLabel className="h-5 sm:h-6 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.aliases);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28] ${
                    active ? 'text-[#161513] font-semibold' : 'text-[#66615A] hover:text-[#161513]'
                  }`}
                >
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

          <div className="hidden lg:flex items-center shrink-0">
            <Button variant="primary" size="md" arrow="right" to="/contact">
              Start a Project
            </Button>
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

      {/* Mobile Solid Obsidian Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0B0F0D] text-[#FAF8F3] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <Link to="/" onClick={() => setMobileOpen(false)} aria-label="JUNXION Home">
                  <Logo variant="light" showStudioLabel className="h-5 w-auto" />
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

              <nav className="mt-8 flex flex-col gap-3" aria-label="Mobile Navigation">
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
              <Button variant="primary" size="lg" arrow="right" fullWidth to="/contact">
                Start a Project
              </Button>
              {whatsappHref && (
                <Button variant="secondary-dark" size="lg" arrow="external" fullWidth href={whatsappHref}>
                  Message on WhatsApp
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
