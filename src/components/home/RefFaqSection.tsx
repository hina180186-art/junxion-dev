import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';
import { getWhatsappUrl } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export interface RefFaqItem {
  question: string;
  answer: string;
}

export const REF_FAQS: RefFaqItem[] = [
  {
    question: 'How much does a website or Shopify store cost?',
    answer:
      'Every project is custom-quoted in writing based on the pages, features, and platform you choose. Share what you need on WhatsApp or in the quote card below and we will reply with a clear fixed price.',
  },
  {
    question: 'Should I choose Custom Code, WordPress, or Shopify?',
    answer:
      'Shopify is ideal for online stores managing products, cart, and orders. WordPress fits businesses that want easy day-to-day text and image edits. Custom Code is best when speed, custom design, or WhatsApp flows matter most. We guide you honestly before you spend.',
  },
  {
    question: 'How do payments and pricing work?',
    answer:
      'You receive a written scope and fixed price before work begins — no surprise charges. We accept PKR and USD depending on where your business operates.',
  },
  {
    question: 'Will my website work well on phones and show up on Google?',
    answer:
      'Yes. Every website is built mobile-first, checked across phone, tablet, and desktop screens, and structured with clean HTML, metadata, and sitemap setup ready for Google.',
  },
  {
    question: 'Do I own the website, domain, and accounts?',
    answer:
      'Yes — 100%. When we launch, the website code, domain, hosting, and store logins stay in your name with simple handover notes.',
  },
];

export function buildRefFaqSchema(): Record<string, unknown> {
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
      className="relative scroll-mt-24 overflow-x-clip bg-pureWhite py-16 text-ink sm:py-20 lg:py-28"
    >
      {/* Subtle architectural crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-10 hidden font-mono text-sm text-ink/20 lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-8 hidden font-mono text-sm text-ink/20 lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-10 hidden font-mono text-sm text-ink/20 lg:block"
      >
        +
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14"
        >
          {/* LEFT: Sticky Heading + Ask on WhatsApp button */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.95rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Straight answers before we start.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70 sm:text-base">
              No jargon, no hidden fees. Still unsure? Message us directly.
            </p>

            <div className="mt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'faq_sidebar' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
              >
                <span>Ask on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* RIGHT: 5 Plain-English Accordion Rows */}
          <div className="space-y-3 lg:col-span-7">
            {REF_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ref-faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[20px] border transition-[background-color,border-color,box-shadow] duration-300 ${
                    isOpen
                      ? 'border-electricLime bg-warmCanvas shadow-[0_12px_32px_-16px_rgba(20,21,18,0.12)]'
                      : 'border-borderNeutral bg-pureWhite hover:border-ink/35'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span className="font-mono text-xs font-bold tracking-[0.12em] text-ink/45 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-base font-bold leading-snug tracking-tight text-ink sm:text-lg">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[background-color,color,border-color] duration-200 ${
                        isOpen
                          ? 'border-ink bg-ink text-electricLime'
                          : 'border-borderNeutral bg-warmCanvas text-ink'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 320, damping: 32 }
                        }
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ink/78 sm:px-6 sm:pb-6 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
