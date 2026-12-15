import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

const FOOTER_LINK_CLASS =
  'inline-flex items-center min-h-[40px] py-1 md:min-h-0 md:py-0 text-sm text-[#FAF8F3]/85 hover:text-[#D4B996] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F0D]';

const NAVIGATION_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Studio', href: '/studio' },
  { label: 'Contact', href: '/contact' },
];

const CAPABILITY_LINKS = [
  { label: 'Website Development', href: '/services#build' },
  { label: 'App Development', href: '/services#build' },
  { label: 'SEO Systems', href: '/services#grow' },
  { label: 'AI Ads & Creative', href: '/services#grow' },
  { label: 'Branding & Identity', href: '/services#brand' },
  { label: 'WhatsApp Automation', href: '/services#build' },
];

export function Footer() {
  const [copied, setCopied] = useState(false);
  const email = SITE_CONFIG.email.trim();
  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <footer className="relative bg-[#0B0F0D] text-[#FAF8F3] border-t border-white/10 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Executive 12-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1 (4 cols — Brand & Direct Contact) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label="JUNXION Digital Studio Home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996]"
            >
              <BrandLogo variant="light" className="h-7 sm:h-8 w-auto" />
            </Link>

            <p className="text-sm leading-relaxed text-[#A3ABA7] max-w-sm">
              Founder-led digital studio engineering custom websites, apps, AI ads, and automation.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {email && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
                  className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-xs font-medium text-[#FAF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B996]"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2} />
                  ) : (
                    <Mail className="w-3.5 h-3.5 text-[#D4B996]" strokeWidth={1.6} />
                  )}
                  <span>{copied ? 'Copied' : email}</span>
                </button>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#B54D28] hover:bg-[#9E3F1E] text-xs font-semibold text-[#FAF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              )}
            </div>
          </div>

          {/* Column 2 (2 cols — Navigation) */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] mb-5">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (3 cols — Single Vertical Capabilities List) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] mb-5">
              CAPABILITIES
            </h3>
            <ul className="space-y-2.5">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (3 cols — Studio Info) */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] mb-5">
              STUDIO
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A3ABA7]">
              <li>{SITE_CONFIG.availability.studioLocationLine}</li>
              <li>{SITE_CONFIG.availability.studioModelLine}</li>
              <li>{SITE_CONFIG.availability.studioScopeLine}</li>
            </ul>
            <div className="pt-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4B996] hover:text-[#FAF8F3] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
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
