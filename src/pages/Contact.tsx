import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { GBP_MAPS_URL, SeoHead } from '../components/SeoHead';
import { HeroLineRise, JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
import { QuoteForm } from '../components/QuoteForm';
import { COORDINATES_LABEL } from '../components/services/ServicePageParts';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

const CONTACT_FAQS = [
  {
    q: 'How fast will I receive my quote?',
    a: 'Within 24 hours on business days. Most simple scopes receive a clear written quote the same day.',
  },
  {
    q: 'Do I need to have my content ready before contacting you?',
    a: 'Not at all. Tell us about your business and goals—we can guide your page structure, copy, and visual layout together.',
  },
  {
    q: 'Can we jump on a call or WhatsApp video?',
    a: 'Absolutely. Once you share the brief, we can schedule a quick WhatsApp call or Google Meet to walk through everything.',
  },
  {
    q: 'Is there any obligation after getting a quote?',
    a: 'None. Our written quotes and initial consultations are 100% free with zero pressure.',
  },
] as const;

const CONTACT_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://junxion.dev/contact' },
  ],
};

function resolveInitialServices(param: string | null): string[] {
  const normalized = (param ?? '').trim().toLowerCase();
  if (!normalized) return ['Custom Website'];
  const map: Record<string, string> = {
    custom: 'Custom Website',
    'custom-websites': 'Custom Website',
    wordpress: 'WordPress Website',
    'wordpress-websites': 'WordPress Website',
    shopify: 'Shopify Store',
    'shopify-stores': 'Shopify Store',
    seo: 'SEO & Google Growth',
    'seo-google-growth': 'SEO & Google Growth',
    ads: 'AI UGC Video Ads',
    'ai-ugc-ads': 'AI UGC Video Ads',
    brand: 'Branding & Logo',
    branding: 'Branding & Logo',
    'branding-logo': 'Branding & Logo',
  };
  return [map[normalized] ?? 'Custom Website'];
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [showLiveMap, setShowLiveMap] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const initialServices = useMemo(
    () => resolveInitialServices(searchParams.get('service')),
    [searchParams]
  );

  useEffect(() => {
    if (!copiedEmail) return;
    const t = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedEmail]);

  useEffect(() => {
    if (!copiedPhone) return;
    const t = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedPhone]);

  const copyValue = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    if (type === 'email') setCopiedEmail(true);
    else setCopiedPhone(true);
  };

  const directWhatsappHref =
    getWhatsappUrl('Hi JUNXION, I would like to request a written quote for my project.') ??
    SITE_CONFIG.whatsappDirectUrl;

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Get a Fixed Written Website Quote | Contact JUNXION Gujranwala"
        description="Tell us about your business in 30 seconds. Get a clear fixed written quote for websites, Shopify, WordPress, SEO, or AI UGC ads in Gujranwala within 24 hours."
        canonicalPath="/contact"
        jsonLd={CONTACT_BREADCRUMB_SCHEMA}
      />

      {/* 1. COMPACT HERO */}
      <section className="relative overflow-hidden bg-ink pb-10 pt-8 text-pureWhite sm:pb-14 sm:pt-12">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-end">
            <span className="font-mono text-[11px] tracking-[0.14em] text-pureWhite/40">
              {COORDINATES_LABEL}
            </span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/85">
                CONTACT · GET A QUOTE
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.35rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-pureWhite">
              <HeroLineRise>Get your exact price</HeroLineRise>
              <HeroLineRise delay={0.08}>
                <span className="font-serif font-normal italic text-electricLime">in writing.</span>
              </HeroLineRise>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pureWhite/72 sm:text-base">
              Tell us about your business in 30 seconds. We reply within 24 hours with a clear
              fixed price, typical timeline, and honest recommendation.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-pureWhite/75 sm:text-sm">
              {['Fixed written quotes', '24-hour response', 'Direct line to team'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE QUOTE HUB (Warm Cream #F4F1E9) */}
      <section className="bg-warmCanvas py-12 text-ink sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Direct Contact Card + Instant Dark Map Facade */}
            <aside className="space-y-5 lg:col-span-5">
              <div className="rounded-[24px] border border-white/10 bg-ink p-6 text-pureWhite shadow-floating sm:p-7">
                <h2 className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                  Direct Contact &amp; Studio Hub
                </h2>

                <div className="mt-5 flex items-center gap-4 rounded-[16px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[12px] border border-white/15 bg-[#1d1e1a]">
                    <picture>
                      <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                      <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                      <img
                        src="/images/director-mohid-480.webp"
                        alt={`${SITE_CONFIG.directorName} — ${SITE_CONFIG.directorTitle}`}
                        width={480}
                        height={652}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[38%_14%]"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold leading-snug text-pureWhite">
                      {SITE_CONFIG.directorName}
                    </p>
                    <p className="text-xs leading-snug text-pureWhite/68">
                      {SITE_CONFIG.directorTitle}
                    </p>
                    <p className="mt-0.5 text-xs text-pureWhite/50">Gujranwala, Pakistan</p>
                  </div>
                </div>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'contact_hub_card' })}
                  className="btn-shine-sweep group mt-5 flex min-h-[48px] w-full items-center justify-between rounded-[12px] bg-electricLime px-4 py-3 text-sm font-semibold text-ink shadow-limeGlow transition-colors hover:bg-pureWhite"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 text-sm font-medium text-pureWhite/90 hover:text-electricLime"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-pureWhite/55" aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.email, 'email')}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-[10px] border border-white/12 bg-white/[0.06] px-3.5 font-mono text-xs font-medium text-pureWhite hover:border-electricLime hover:text-electricLime"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-electricLime" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-70" />
                    )}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
                  <a
                    href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                    className="inline-flex min-h-[44px] min-w-0 items-center gap-2.5 text-sm font-medium text-pureWhite/90 hover:text-electricLime"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-pureWhite/55" aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.whatsappDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.whatsappDisplay, 'phone')}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-[10px] border border-white/12 bg-white/[0.06] px-3.5 font-mono text-xs font-medium text-pureWhite hover:border-electricLime hover:text-electricLime"
                  >
                    {copiedPhone ? (
                      <Check className="h-3.5 w-3.5 text-electricLime" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-70" />
                    )}
                    <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-col gap-1.5 border-t border-white/10 pt-4 text-xs text-pureWhite/60">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-electricLime/80" aria-hidden="true" />
                    <span>Available 9:00 AM – 9:00 PM PKT</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-pureWhite/48">
                    Serving Gujranwala, Lahore, Sialkot, Gujrat, Sheikhupura, and internationally online.
                  </p>
                </div>
              </div>

              {/* FAST DARK GUJRANWALA MAP FACADE (zero slow inverted widget on load) */}
              <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#151713] shadow-card">
                <div className="relative h-[220px] w-full sm:h-[240px]">
                  {showLiveMap ? (
                    <iframe
                      title="JUNXION Digital Studio interactive map in Gujranwala, Pakistan"
                      src="https://www.google.com/maps?q=JUNXION+Digital+Studio+Gujranwala+Pakistan&z=13&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : (
                    <>
                      <svg
                        viewBox="0 0 480 240"
                        aria-hidden="true"
                        className="h-full w-full object-cover"
                      >
                        <rect width="480" height="240" fill="#151713" />
                        <g stroke="rgba(255,255,255,0.065)" strokeWidth="1" fill="none">
                          <path d="M-20 40 L190 88 L500 18" />
                          <path d="M-10 116 L240 124 L500 84" />
                          <path d="M-10 190 L205 166 L495 206" />
                          <path d="M72 -10 L118 250" />
                          <path d="M168 -10 L212 250" />
                          <path d="M272 -10 L246 250" />
                          <path d="M368 -10 L396 250" />
                        </g>
                        <g stroke="rgba(255,255,255,0.14)" strokeWidth="2.4" fill="none">
                          <path d="M0 152 Q145 138 240 120 T480 86" />
                          <path d="M204 0 Q222 76 240 120 T288 248" />
                          <path d="M36 245 L178 164 L348 134 L480 172" />
                        </g>
                        <defs>
                          <radialGradient id="facade-pin-glow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#D7F36A" stopOpacity="0.45" />
                            <stop offset="60%" stopColor="#D7F36A" stopOpacity="0.12" />
                            <stop offset="100%" stopColor="#D7F36A" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle cx="240" cy="120" r="58" fill="url(#facade-pin-glow)" />
                        <circle cx="240" cy="120" r="24" fill="none" stroke="rgba(215,243,106,0.32)" />
                        <circle cx="240" cy="120" r="10" fill="rgba(215,243,106,0.2)" />
                        <circle cx="240" cy="120" r="5" fill="#D7F36A" />
                      </svg>
                      <button
                        type="button"
                        onClick={() => setShowLiveMap(true)}
                        className="absolute right-3 top-3 inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-ink/85 px-4 text-xs font-semibold text-pureWhite backdrop-blur-md transition-colors hover:border-electricLime hover:text-electricLime"
                      >
                        Load interactive map
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-ink px-4 py-3">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-pureWhite/80 sm:text-[11px]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-electricLime" aria-hidden="true" />
                    <span>JUNXION Studio · Gujranwala</span>
                  </p>
                  <a
                    href={GBP_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-electricLime px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-pureWhite"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN: Unified Shared QuoteForm */}
            <div className="rounded-[24px] border border-borderNeutral bg-pureWhite p-6 shadow-card sm:p-8 lg:col-span-7 lg:p-9">
              <QuoteForm
                variant="contact"
                initialServices={initialServices}
                layoutGroupId="contact-currency-pill"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. FAQ SECTION (Redundant 01–03 timeline removed to shorten mobile scroll) */}
      <section className="border-t border-borderNeutral bg-pureWhite py-12 text-ink sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">
              — FREQUENTLY ASKED
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              Answers before you reach out.
            </h2>
          </div>

          <div className="mt-8 divide-y divide-borderNeutral border-y border-borderNeutral">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-display text-base font-bold text-ink">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink/60 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-ink' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.22, ease: JUNXION_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-4 text-sm leading-relaxed text-ink/70">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
