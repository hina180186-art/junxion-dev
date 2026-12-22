import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  MonotonicStepRail,
  useMonotonicStepRail,
  useReducedMotion,
} from '../../lib/motion';
import { HairlineFigure } from '../ui/HairlineFigure';
import { trackEvent } from '../../lib/analytics';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    description: 'Align on business goals, audience, and a clear fixed project scope upfront.',
  },
  {
    num: '02',
    title: 'Design',
    description: 'Shape layout hierarchy, responsive structure, and distinct visual direction.',
  },
  {
    num: '03',
    title: 'Develop',
    description: 'Build clean production code, workflows, and speed checkpoints across devices.',
  },
  {
    num: '04',
    title: 'Launch',
    description: 'Verify quality, coordinate domain hosting, and hand over complete ownership.',
  },
] as const;

export function ProcessTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const rail = useMonotonicStepRail({
    targetRef: timelineRef,
    stepCount: PROCESS_STEPS.length,
    thresholds: [0.05, 0.3, 0.56, 0.8],
    offset: ['start 82%', 'end 74%'],
    reducedMotion,
  });

  const activeVisualIdx = rail.activeIndex >= 0 ? rail.activeIndex : 0;

  return (
    <div className="bg-pureWhite">
      <section
        aria-labelledby="process-heading"
        className="relative overflow-x-clip rounded-t-[28px] md:rounded-t-[32px] bg-ink py-16 text-warmCanvas md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Editorial Heading + Hairline Engineering Path */}
            <div className="lg:sticky lg:top-24 lg:col-span-6 space-y-7">
              <div>
                <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                  — Process
                </p>
                <h2
                  id="process-heading"
                  className="font-section-h2 mt-3 max-w-xl text-pureWhite"
                >
                  A clear process. From first conversation to launch.
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-warmCanvas/80">
                  Every stage moves cleanly in sequence — so you always know what happens next.
                </p>

                <div className="mt-7">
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
              </div>

              <div className="hidden lg:block max-w-[360px]">
                <HairlineFigure
                  kind="process"
                  borderless
                  compact
                  externalActive={activeVisualIdx}
                  ariaLabel="Four-node connected engineering process path"
                />
              </div>
            </div>

            {/* Strictly Monotonic Vertical Step Rail */}
            <div ref={timelineRef} className="lg:col-span-6">
              <MonotonicStepRail
                steps={PROCESS_STEPS}
                activeIndex={rail.activeIndex}
                progress={rail.progress}
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
