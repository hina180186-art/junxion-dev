import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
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
  { label: 'WhatsApp Automation', href: '/services#build' },
];

export function Footer() {
  const email = SITE_CONFIG.email.trim();
  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );

  const connectItems: Array<{ label: string; href: string; external?: boolean }> = [];
  if (email) {
    connectItems.push({ label: 'Email', href: `mailto:${email}` });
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
        {/* Top Row: Oversized Display Wordmark, Tagline, and Direct Contact Links */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <Link
              to="/"
              aria-label="JUNXION Digital Studio Home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996]"
            >
              <Logo variant="light" showStudioLabel className="h-8 sm:h-10 w-auto" />
            </Link>
            <p className="text-base sm:text-lg text-[#A3ABA7] max-w-md leading-relaxed">
              Founder-led. Custom-engineered. Built to convert.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-sm font-medium text-[#FAF8F3] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D4B996]" strokeWidth={1.6} />
                <span>{email}</span>
              </a>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#B54D28] hover:bg-[#9E3F1E] text-sm font-semibold text-[#FAF8F3] transition-colors"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </a>
            )}
          </div>
        </div>

        {/* 3-Column Navigation Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            connectItems.length > 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-10 py-12 border-b border-white/10`}
        >
          {/* Pages */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Pages
            </h3>
            <ul className="space-y-2.5">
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

          {/* Services (6 Pillars/Capabilities) */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
              Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          {connectItems.length > 0 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3ABA7] mb-5">
                Connect
              </h3>
              <ul className="space-y-2.5">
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

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.14em] text-[#A3ABA7]">
          <p>© 2026 {SITE_CONFIG.studioName}. All rights reserved.</p>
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
