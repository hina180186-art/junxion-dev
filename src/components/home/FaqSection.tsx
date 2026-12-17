import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { JUNXION_EASE, Reveal, useReducedMotion } from '../MotionPrimitives';
import { HOMEPAGE_FAQS } from '../../data/faqs';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip border-t border-borderNeutral bg-pureWhite py-14 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (Same Container Left Edge as Rest of Site) */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2.5">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                  FAQ
                </span>
              </div>

              <h2
                id="faq-heading"
                className="font-section-h2 mt-3 font-bold text-ink"
              >
                Answers before we begin.
              </h2>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-softGraphite sm:text-base">
                Straightforward answers on scope, timelines, communication, and code ownership.
              </p>

              <div className="mt-6">
                <Link
                  to="/services"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-borderNeutral underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span>Full Service Scope</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Accessible Accordion (No Contact Card) */}
          <div className="divide-y divide-borderNeutral border-y border-borderNeutral lg:col-span-7">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${faq.num}`;
              const buttonId = `faq-trigger-${faq.num}`;

              return (
                <div key={faq.num} className="transition-colors duration-200 hover:bg-warmCanvas/45">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full min-h-[68px] items-center justify-between gap-4 px-2 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono text-xs font-semibold tracking-technical text-softGraphite">
                        {faq.num}
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                        {faq.question}
                      </span>
                    </div>

                    <motion.span
                      aria-hidden="true"
                      animate={reducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-ink bg-electricLime text-ink'
                          : 'border-borderNeutral bg-warmCanvas text-ink'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.1} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.22, ease: JUNXION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-10 pr-4 sm:pl-12 sm:pr-8">
                          <p className="text-[15px] leading-relaxed text-softGraphite sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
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
