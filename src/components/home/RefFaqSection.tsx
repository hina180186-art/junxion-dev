import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';
import { getWhatsappUrl } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export const REF_FAQS = [
  {
    question: 'How much does a website or Shopify store cost?',
    answer:
      'Every project is custom-quoted in writing based on pages, features, and platform. Share what you need below or on WhatsApp and receive a clear fixed quote within 24 hours.',
  },
  {
    question: 'Should I choose Custom Code, WordPress, or Shopify?',
    answer:
      'Custom Code is fastest for flagship business sites and apps. WordPress suits easy editing. Shopify fits e-commerce stores selling physical products with COD and card checkout.',
  },
  {
    question: 'Do I own the website, domain, and accounts?',
    answer:
      'Yes — 100%. All source code, domains, hosting, and store logins belong solely to your business from handover day with zero lock-in retainers.',
  },
] as const;

export function buildRefFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: REF_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function RefFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();
  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, I have a quick question before starting a project.') ??
    '/contact';

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-pureWhite py-12 text-ink sm:py-16 lg:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">— FAQ</p>
            <h2
              id="faq-heading"
              className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)', lineHeight: 1.08 }}
            >
              Straight answers before we start.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">
              No jargon, no hidden fees. Still unsure? Message us directly.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('cta_whatsapp', { location: 'faq_sidebar' })}
              className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite"
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-electricLime" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {REF_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ref-faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[18px] border transition-colors ${
                    isOpen ? 'border-ink/35 bg-warmCanvas' : 'border-borderNeutral bg-pureWhite'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base font-bold leading-snug text-ink">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                        isOpen
                          ? 'border-ink bg-ink text-electricLime'
                          : 'border-borderNeutral bg-warmCanvas text-ink'
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-ink/78">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
