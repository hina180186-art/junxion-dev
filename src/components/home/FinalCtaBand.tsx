import type { ReactNode } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { Reveal } from '../MotionPrimitives';
import { FinalCtaBriefCard } from './FinalCtaBriefCard';
import { SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export interface FinalCtaBandProps {
  id?: string;
  eyebrow?: string;
  heading?: ReactNode;
  copy?: string;
}

export function FinalCtaBand({
  id = 'final-cta-section',
  eyebrow = 'Ready to start?',
  heading = (
    <>
      Need a website or system built{' '}
      <span className="font-serif font-normal italic">properly?</span>
    </>
  ),
  copy = 'Send a brief here or message directly on WhatsApp. Expect a clear reply and written fixed quote within 24 hours.',
}: FinalCtaBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative overflow-x-clip border-t border-ink/15 bg-electricLime py-14 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 lg:pt-2">
            <Reveal>
              <p className="font-mono text-xs font-semibold uppercase tracking-technical text-ink">
                {eyebrow}
              </p>
              <h2
                id={`${id}-heading`}
                className="mt-3 font-display text-4xl font-bold leading-tight tracking-editorial text-ink sm:text-5xl lg:text-[54px]"
              >
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-softGraphite sm:text-[17px]">
                {copy}
              </p>
            </Reveal>
          </div>

          <div className="w-full lg:col-span-6">
            <FinalCtaBriefCard />

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-ink">
              <a
                href={SITE_CONFIG.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'final_cta_secondary' })}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm underline decoration-ink/45 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-electricLime"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <span aria-hidden="true" className="text-ink/50">
                ·
              </span>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                onClick={() => trackEvent('cta_email', { location: 'final_cta_secondary' })}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm underline decoration-ink/45 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-electricLime"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>

            <p className="mt-1 text-sm font-medium text-ink">
              {SITE_CONFIG.whatsappDisplay} · {SITE_CONFIG.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
