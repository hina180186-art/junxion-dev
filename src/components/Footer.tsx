import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

const FOOTER_LINK_CLASS =
  'inline-flex items-center min-h-[44px] py-1 md:min-h-0 md:py-0 text-sm text-[#FAF8F3]/85 hover:text-[#D4B996] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F0D]';

const FOOTER_SERVICES = [
  { label: 'Websites', href: '/services#build' },
  { label: 'Apps', href: '/services#build' },
  { label: 'SEO', href: '/services#grow' },
  { label: 'AI Ads', href: '/services#grow' },
  { label: 'Branding', href: '/services#brand' },
  { label: 'Automation', href: '/services#build' },
];

export function Footer() {
  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );

  const connectItems: Array<{ label: string; href: string; external?: boolean }> = [];
  if (SITE_CONFIG.email.trim()) {
    connectItems.push({ label: 'Email', href: `mailto:${SITE_CONFIG.email.trim()}` });
  }
  if (whatsappUrl) {
    connectItems.push({ label: 'WhatsApp', href: whatsappUrl, external: true });
  }
  if (SITE_CONFIG.instagram.trim()) {
    connectItems.push({ label: 'Instagram', href: SITE_CONFIG.instagram.trim(), external: true });
  }
  if (SITE_CONFIG.linkedin.trim()) {
    connectItems.push({ label: 'LinkedIn', href: SITE_CONFIG.linkedin.trim(), external: true });
  }

  return (
    <footer className="relative bg-[#0B0F0D] text-[#FAF8F3] border-t border-white/10 pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            connectItems.length > 0 ? 'lg:grid-cols-12' : 'lg:grid-cols-9'
          } gap-10 pb-14 border-b border-white/10`}
        >
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              aria-label="JUNXION Digital Studio Home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996]"
            >
              <Logo variant="light" showStudioLabel className="h-6 w-auto" />
            </Link>
            <p className="text-sm text-[#A3ABA7] leading-relaxed max-w-xs">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Pages Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Pages
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className={FOOTER_LINK_CLASS}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/work" className={FOOTER_LINK_CLASS}>
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services" className={FOOTER_LINK_CLASS}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/studio" className={FOOTER_LINK_CLASS}>
                  Studio
                </Link>
              </li>
              <li>
                <Link to="/contact" className={FOOTER_LINK_CLASS}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column (All 6 Core Services) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column (hidden automatically if all configured values are empty) */}
          {connectItems.length > 0 && (
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
                Connect
              </h3>
              <ul className="space-y-3">
                {connectItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noreferrer' : undefined}
                      className={`inline-flex items-center gap-1.5 ${FOOTER_LINK_CLASS}`}
                    >
                      <span>{item.label}</span>
                      {item.external && <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.16em] text-[#A3ABA7]">
          <p>© 2026 {SITE_CONFIG.studioName}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className={FOOTER_LINK_CLASS}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={FOOTER_LINK_CLASS}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
