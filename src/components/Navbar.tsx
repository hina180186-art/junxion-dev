import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { JUNXION_EASE } from './MotionPrimitives';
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
      <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/[0.82] backdrop-blur-md border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          <Link to="/" aria-label="JUNXION Home" className="shrink-0 py-1">
            <Logo variant="dark" className="h-5 sm:h-6 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.aliases);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors z-10 ${
                    active ? 'text-[#161513] font-semibold' : 'text-[#66615A] hover:text-[#161513]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] -z-10"
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shadow-[0_6px_20px_-6px_rgba(181,77,40,0.45)]"
            >
              <span>Start a Project</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E6E0D4] text-[#161513]"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Dark Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0B0F0D] text-[#FAF8F3] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <Logo variant="light" className="h-5 w-auto" />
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
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.26, ease: JUNXION_EASE }}
                  >
                    <NavLink
                      to={item.path}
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
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] border border-white/15 text-[#FAF8F3] text-sm font-medium"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4B996]" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
