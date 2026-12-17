import { Reveal } from '../MotionPrimitives';
import { TESTIMONIALS } from '../../data/testimonials';

/**
 * Renders verified client testimonials right below Selected Work.
 * Automatically stays hidden (returns null) until real entries exist.
 */
export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-x-clip border-b border-borderNeutral bg-warmCanvas py-14 text-ink md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                Client words
              </span>
            </div>
            <h2
              id="testimonials-heading"
              className="font-section-h2 mt-3 font-bold text-ink"
            >
              What clients say
            </h2>
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((item, idx) => (
            <Reveal key={`${item.name}-${item.business}`} delay={idx * 0.05} className="h-full">
              <figure className="flex h-full flex-col justify-between rounded-card border border-borderNeutral bg-pureWhite p-6 shadow-card">
                <blockquote className="text-[15px] leading-relaxed text-ink sm:text-base">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-borderNeutral pt-4">
                  <p className="font-display text-sm font-bold text-ink">{item.name}</p>
                  <p className="text-xs text-softGraphite">
                    {item.role}, {item.business}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
