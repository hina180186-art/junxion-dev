import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: HomeFaqItem[] = [
  {
    question: 'How much does a website or Shopify store cost?',
    answer:
      'Every project is custom-quoted in writing based on the pages, features, and platform you choose — no surprise add-ons or generic rate cards. Send us a quick WhatsApp note for a clear quote.',
  },
  {
    question: 'How many days does it take to launch?',
    answer:
      'Most business websites and Shopify stores launch in 1 to 3 weeks, while custom web apps and AI WhatsApp bots take 2 to 4 weeks. We lock milestone dates in writing before kickoff.',
  },
  {
    question: 'Should I pick WordPress, Shopify, or Custom Code?',
    answer:
      'Shopify works best for online stores managing products and shipping. WordPress fits businesses that want easy day-to-day content edits. Custom React code is ideal for maximum speed, unique UX, or web apps — we guide you honestly based on your budget.',
  },
  {
    question: 'Will my website work smoothly on mobile and show up on Google?',
    answer:
      'Yes. Every website is built mobile-first, tested across real phone and desktop sizes, and shipped with clean semantic HTML, metadata, structured data, and XML sitemap setup ready to index.',
  },
  {
    question: 'Do I get full ownership of my website, domain, and logins?',
    answer:
      'Yes — 100%. At handover, the website, source code, domain, hosting, and store accounts belong directly to your business with clear walkthrough notes.',
  },
];

export function buildHomeFaqSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-ink py-14 text-pureWhite sm:py-16 lg:py-24"
    >
      {/* Diffused electric-lime ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-electricLime/[0.10] blur-[120px]"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
            — Common Questions
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
          >
            Straight answers before we start.
          </h2>
        </div>

        <div className="mt-10 space-y-3.5">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `home-faq-panel-${idx}`;
            return (
              <motion.div
                key={item.question}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`overflow-hidden rounded-[22px] border backdrop-blur-xl transition-[background-color,border-color,box-shadow,transform] duration-300 ${
                  isOpen
                    ? 'border-electricLime/45 bg-electricLime/[0.08] shadow-[0_0_30px_rgba(215,243,106,0.12)]'
                    : 'border-white/10 bg-white/[0.045] hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electricLime sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold leading-snug tracking-tight text-pureWhite sm:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,color,border-color] duration-300 ${
                      isOpen
                        ? 'rotate-45 border-electricLime bg-electricLime text-ink'
                        : 'border-white/15 bg-white/[0.06] text-pureWhite'
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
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
                      <p className="border-t border-white/10 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-pureWhite/80 sm:px-6 sm:pb-6 sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
