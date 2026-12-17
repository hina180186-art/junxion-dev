import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, useReducedMotion } from '../MotionPrimitives';
import { trackEvent } from '../../lib/analytics';

interface ProcessStep {
  num: string;
  title: string;
  summary: string;
  threshold: number;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discover',
    summary: 'Align on business goals, audience, and a clear fixed project scope upfront.',
    threshold: 0.06,
  },
  {
    num: '02',
    title: 'Design',
    summary: 'Shape layout hierarchy, responsive structure, and distinct visual direction.',
    threshold: 0.34,
  },
  {
    num: '03',
    title: 'Develop',
    summary: 'Build clean production code, workflows, and speed checkpoints across devices.',
    threshold: 0.62,
  },
  {
    num: '04',
    title: 'Launch',
    summary: 'Verify quality, coordinate domain hosting, and hand over complete ownership.',
    threshold: 0.86,
  },
];

export function isProcessStepFilled(
  progress: number,
  threshold: number,
  reducedMotion: boolean
): boolean {
  if (reducedMotion) return true;
  const clamped = Math.min(1, Math.max(0, progress));
  return clamped >= threshold;
}

export function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [progressValue, setProgressValue] = useState<number>(reducedMotion ? 1 : 0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 82%'],
  });

  const clampedProgress = useTransform(scrollYProgress, (latest) =>
    Math.min(1, Math.max(0, latest))
  );

  const tipTop = useTransform(clampedProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  useEffect(() => {
    if (reducedMotion) {
      setProgressValue(1);
      return;
    }
    setProgressValue(Math.min(1, Math.max(0, scrollYProgress.get())));
  }, [reducedMotion, scrollYProgress]);

  useMotionValueEvent(clampedProgress, 'change', (latest) => {
    if (!reducedMotion) {
      setProgressValue(Math.min(1, Math.max(0, latest)));
    }
  });

  return (
    <div className="bg-pureWhite">
      <section
        aria-labelledby="process-heading"
        className="relative overflow-x-clip rounded-t-card-lg border-b border-softGraphite bg-ink py-14 text-warmCanvas md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Sticky Editorial Heading Block on Desktop Below Navbar */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <Reveal>
                <div className="flex items-center gap-2.5">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
                    Process
                  </span>
                </div>
                <h2
                  id="process-heading"
                  className="mt-3 max-w-xl font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-pureWhite"
                >
                  A clear process. From first conversation to{' '}
                  <span className="font-serif font-normal italic text-electricLime">launch.</span>
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-pureWhite/75 sm:text-base">
                  Every stage moves cleanly in sequence—so you always know what happens next.
                </p>

                <div className="mt-8">
                  <Link
                    to="/contact"
                    onClick={() => trackEvent('cta_start_project', { location: 'process' })}
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Vertical Bidirectional Scroll Timeline (Mobile + Desktop) */}
            <div ref={timelineRef} className="relative lg:col-span-6">
              <div className="relative pl-14 sm:pl-16">
                {/* Rail Container (track + lime beam + leading glow dot) */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-5 top-5 w-[3px] sm:left-6"
                >
                  <div className="h-full w-[2px] bg-pureWhite/25" />

                  <motion.div
                    style={{ scaleY: reducedMotion ? 1 : clampedProgress }}
                    className="absolute inset-0 w-[3px] origin-top bg-electricLime shadow-limeGlow"
                  />

                  {!reducedMotion && progressValue > 0.01 && progressValue < 0.99 && (
                    <motion.span
                      style={{ top: tipTop }}
                      className="absolute left-[1.5px] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink bg-electricLime shadow-limeGlow"
                    />
                  )}
                </div>

                <div className="space-y-12">
                  {PROCESS_STEPS.map((step) => {
                    const isFilled = isProcessStepFilled(
                      progressValue,
                      step.threshold,
                      reducedMotion
                    );

                    return (
                      <div
                        key={step.num}
                        data-process-step={step.num}
                        data-filled={isFilled ? 'true' : 'false'}
                        className="relative border-b border-softGraphite pb-10 last:border-b-0 last:pb-0"
                      >
                        {/* Circle >= 40px centered on rail + single gentle pulse halo */}
                        <div
                          aria-hidden="true"
                          className={`absolute -left-14 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors duration-150 sm:-left-16 sm:h-12 sm:w-12 sm:text-sm ${
                            isFilled
                              ? 'border-electricLime bg-electricLime text-ink ring-4 ring-electricLime/35 shadow-limeGlow'
                              : 'border-pureWhite/35 bg-ink text-pureWhite/75'
                          }`}
                        >
                          {!reducedMotion && isFilled && (
                            <motion.span
                              key={`pulse-${step.num}`}
                              initial={{ scale: 1, opacity: 0.55 }}
                              animate={{ scale: 1.4, opacity: 0 }}
                              transition={{ duration: 0.55 }}
                              className="pointer-events-none absolute inset-0 rounded-full border-2 border-electricLime"
                            />
                          )}
                          <span className="relative">{step.num}</span>
                        </div>

                        {/* Static crisp typography in all states */}
                        <article>
                          <div className="flex items-baseline gap-3">
                            <span
                              className={`font-mono text-xs font-semibold uppercase tracking-technical transition-colors duration-150 ${
                                isFilled ? 'text-electricLime' : 'text-pureWhite/75'
                              }`}
                            >
                              {step.num}
                            </span>
                            <h3 className="font-display text-2xl font-bold tracking-editorial text-pureWhite sm:text-3xl">
                              {step.title}
                            </h3>
                          </div>

                          <p
                            className={`mt-2.5 max-w-xl text-[15px] leading-relaxed transition-colors duration-150 sm:text-base ${
                              isFilled ? 'text-pureWhite' : 'text-pureWhite/60'
                            }`}
                          >
                            {step.summary}
                          </p>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
