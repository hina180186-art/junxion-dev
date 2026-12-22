import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedAccordion } from '../../lib/motion';
import { HOMEPAGE_FAQS } from '../../data/faqs';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip rounded-t-[28px] md:rounded-t-[32px] border-t border-borderNeutral bg-pureWhite py-16 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky Left Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — FAQ
            </p>
            <h2 id="faq-heading" className="font-section-h2 mt-3 font-bold text-ink">
              Answers before we begin.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
              Straightforward answers on scope, timelines, communication, and code ownership.
            </p>

            <div className="mt-6">
              <Link
                to="/services"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>Explore Full Service Scope</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Smooth Accordion */}
          <div className="border-t border-borderNeutral lg:col-span-7">
            {HOMEPAGE_FAQS.map((faq, idx) => (
              <AnimatedAccordion
                key={faq.num}
                id={`home-faq-${faq.num}`}
                meta={
                  <span className="font-mono text-xs font-semibold tracking-technical text-ink/70 tabular-nums">
                    {faq.num}
                  </span>
                }
                title={faq.question}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              >
                <p className="pl-7 sm:pl-9 text-sm sm:text-base leading-relaxed text-ink/75 max-w-[60ch]">
                  {faq.answer}
                </p>
              </AnimatedAccordion>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
