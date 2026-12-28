import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { QuoteForm } from '../QuoteForm';
import { getWhatsappUrl, SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export function RefQuoteHubSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const directWaHref =
    getWhatsappUrl('Hi JUNXION, please share a fixed written quote for our project.') ??
    '/contact';

  return (
    <section
      id="quote-hub"
      aria-labelledby="quote-hub-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-electricLime py-14 text-ink sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT COLUMN */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2
                id="quote-hub-heading"
                className="font-display font-bold tracking-[-0.03em] text-ink"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', lineHeight: 1.04 }}
              >
                Get your price in writing.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/80 sm:text-base">
                Tell us what you need. We reply within 24 hours with a clear, fixed quote.
              </p>
            </div>

            <div className="rounded-[22px] border border-ink/20 bg-ink p-5 text-pureWhite shadow-[0_24px_56px_-20px_rgba(20,21,18,0.42)] sm:p-6">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <picture>
                    <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                    <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                    <img
                      src="/images/director-mohid-480.webp"
                      alt={`${SITE_CONFIG.directorName} — ${SITE_CONFIG.directorTitle}`}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 rounded-full border border-electricLime/65 object-cover object-[38%_14%]"
                    />
                  </picture>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink bg-[#25D366]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold leading-snug text-pureWhite">
                    {SITE_CONFIG.directorName}
                  </p>
                  <p className="text-xs text-pureWhite/70">{SITE_CONFIG.directorTitle}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-xs text-pureWhite/90">
                  <Mail className="h-4 w-4 shrink-0 text-electricLime" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 text-xs font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
                      <span className="text-electricLime">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'quote_hub_card' })}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Unified Shared QuoteForm */}
          <div className="rounded-[24px] border border-ink/15 bg-pureWhite p-5 shadow-[0_24px_60px_-24px_rgba(20,21,18,0.28)] sm:p-7 lg:col-span-7">
            <QuoteForm variant="home" layoutGroupId="home-currency-pill" />
          </div>
        </div>
      </div>
    </section>
  );
}
