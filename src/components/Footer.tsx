import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';
import { isWorkVisible } from '../data/work';
import { MOTION_EASE, REVEAL_VIEWPORT, useReducedMotion } from '../lib/motion';

const FOOTER_LINK_CLASS =
  'inline-flex items-center min-h-[40px] py-1 md:min-h-0 md:py-0 text-sm text-warmCanvas/85 hover:text-electricLime transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

const NAVIGATION_LINKS = [
  { label: 'Home', href: '/' },
  ...(isWorkVisible ? [{ label: 'Portfolio', href: '/portfolio' }] : []),
  { label: 'Services', href: '/services' },
  { label: 'Studio', href: '/studio' },
  { label: 'Contact', href: '/contact' },
];

const CAPABILITY_LINKS = [
  { label: 'Custom Coded Websites', href: '/services#build' },
  { label: 'WordPress Websites', href: '/services#build' },
  { label: 'Shopify Stores', href: '/services#build' },
  { label: 'AI UGC Video Ads', href: '/services#grow' },
  { label: 'Branding, Logo & Social Posts', href: '/services#brand' },
  { label: 'Automation & WhatsApp Systems', href: '/services#build' },
  { label: 'Technical & On-Page SEO', href: '/services#grow' },
];

export function Footer() {
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const email = SITE_CONFIG.email.trim();
  const whatsappUrl = SITE_CONFIG.whatsappDirectUrl;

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
    <footer
      id="site-footer"
      className="relative border-t border-softGraphite bg-ink pb-10 pt-14 text-pureWhite md:pt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-softGraphite pb-12 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 (Brand & Direct Contact — Full Width on Mobile, 4 Cols Desktop) */}
          <div className="col-span-2 space-y-5 lg:col-span-4">
            <Link
              to="/"
              aria-label="JUNXION Home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
            >
              <BrandLogo variant="light" className="h-7 w-auto sm:h-8" />
            </Link>

            <p className="max-w-sm text-[15px] leading-relaxed text-warmCanvas/80">
              {SITE_CONFIG.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {email && (
                <a
                  href={`mailto:${email}`}
                  onClick={() => trackEvent('cta_email', { location: 'footer' })}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-pureWhite/15 bg-softGraphite px-3.5 py-2 text-[13px] font-medium text-pureWhite transition-colors hover:bg-pureWhite/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <Mail className="h-3.5 w-3.5 text-electricLime" strokeWidth={1.6} aria-hidden="true" />
                  <span>{email}</span>
                </a>
              )}

              {email && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : `Copy email address ${email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-pureWhite/15 bg-softGraphite/70 px-3.5 py-2 text-[13px] font-medium text-pureWhite/85 transition-colors hover:bg-pureWhite/15 hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  {copied && <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'footer' })}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-electricLime px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Column 2 (Navigation — 1 Col Mobile Grid, 2 Cols Desktop) */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-technical text-electricLime">
              Navigation
            </h3>
            <ul className="space-y-2">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 (Capabilities — 1 Col Mobile Grid, 3 Cols Desktop) */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-technical text-electricLime">
              Capabilities
            </h3>
            <ul className="space-y-2">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (Studio Info — Compact on Mobile Grid, 3 Cols Desktop) */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-technical text-electricLime">
              Studio
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm text-pureWhite/75 sm:grid-cols-2 lg:grid-cols-1">
              <li>{SITE_CONFIG.location}</li>
              <li>{SITE_CONFIG.coverage}</li>
              <li>{SITE_CONFIG.availability.studioModelLine}</li>
              <li>{SITE_CONFIG.availability.studioScopeLine}</li>
            </ul>
            <div className="pt-4">
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_start_project', { location: 'footer' })}
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-electricLime transition-colors hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {SITE_CONFIG.socialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-3 pt-2">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={FOOTER_LINK_CLASS}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Legal + Build Stack Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs uppercase tracking-[0.14em] text-pureWhite/70 sm:flex-row">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left">
            <p>© 2026 {SITE_CONFIG.studioName}. All rights reserved.</p>
            <span className="hidden text-softGraphite sm:inline" aria-hidden="true">
              ·
            </span>
            <p className="normal-case tracking-normal text-pureWhite/70">
              Built with React, TypeScript and Tailwind
            </p>
          </div>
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

      {/* Signature Full-Width Monumental Wordmark with Electric Lime trailing dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mt-10 w-full max-w-7xl select-none px-5 pt-2 sm:mt-14 sm:px-8"
      >
        <div className="border-t border-warmCanvas/15 pt-8 sm:pt-10 overflow-hidden">
          <motion.div
            initial={
              reducedMotion
                ? false
                : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.25 }
            }
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: MOTION_EASE }}
            className="relative mx-auto w-full max-w-6xl"
          >
            <img
              src="/images/junxion-logo.png"
              alt=""
              width={691}
              height={102}
              loading="lazy"
              decoding="async"
              className="block w-full object-contain opacity-[0.14] brightness-0 invert"
            />
            <span
              className="pointer-events-none absolute inset-0 bg-electricLime opacity-90"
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
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
