import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

const REPEAT_COUNT = 6;

export function WorkWithUsRibbon() {
  return (
    <Link
      to="/contact"
      onClick={() => trackEvent('cta_start_project', { location: 'work_with_us_ribbon' })}
      aria-label="Work with us — start a project"
      className="cta-ribbon-wrap lime-bar-sheen group relative block overflow-hidden border-t border-ink/20 bg-electricLime py-4 text-ink transition-colors hover:bg-[#e1fa7e] sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
    >
      {/* Sweeping glass sheen on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      <div className="animate-cta-ribbon relative flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10"
          >
            {Array.from({ length: REPEAT_COUNT }).map((_, i) => (
              <div key={`${dup}-${i}`} className="flex shrink-0 items-center gap-6 sm:gap-10">
                <span className="inline-flex items-center gap-2 font-display text-xl font-bold uppercase tracking-[-0.02em] text-ink whitespace-nowrap sm:text-2xl lg:text-3xl">
                  <span>Work With Us</span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12 sm:h-7 sm:w-7"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </span>
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink/80" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Link>
  );
}
