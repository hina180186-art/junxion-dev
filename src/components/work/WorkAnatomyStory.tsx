import { useRef } from 'react';
import { Check } from 'lucide-react';
import { HairlineFigure } from '../ui/HairlineFigure';
import {
  MonotonicStepRail,
  Pinned,
  ScrollTrack,
  useIsDesktop,
  useMonotonicStepRail,
  useReducedMotion,
} from '../../lib/motion';

const ANATOMY_STEPS = [
  {
    num: '01',
    title: 'The brief',
    description: 'The business goal, target customers, and project scope before design begins.',
  },
  {
    num: '02',
    title: 'The approach',
    description: 'Information architecture, visual direction, and key technical decisions.',
  },
  {
    num: '03',
    title: 'The build',
    description: 'Clean custom development, workflows, and responsive checks across devices.',
  },
  {
    num: '04',
    title: 'The outcome',
    description: 'What shipped at launch, complete code handover, and documented results.',
  },
] as const;

function AnatomySchematicFrame({ stageIndex }: { stageIndex: number }) {
  const safeStage = Math.max(0, Math.min(3, stageIndex));
  const stageLabels = ['Brief structure', 'Wireframe grid', 'Styled interface', 'Launch handover'];

  return (
    <div className="rounded-[24px] border border-borderNeutral bg-warmCanvas p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderNeutral pb-3">
        <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
          {stageLabels[safeStage]}
        </span>
        <span className="rounded-full border border-borderNeutral bg-pureWhite px-3 py-1 font-mono text-xs uppercase tracking-technical text-ink/70">
          Illustrative · Not a client project
        </span>
      </div>

      {/* Minimalist generic frame (zero hardware trade dress, zero fake client names) */}
      <div className="rounded-[18px] border border-ink/15 bg-pureWhite p-5 sm:p-6 min-h-[250px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-borderNeutral" />
            <span className="h-2.5 w-2.5 rounded-full bg-borderNeutral" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink" />
          </div>
          <span className="font-mono text-xs text-ink/70 tabular-nums">
            0{safeStage + 1} / 04
          </span>
        </div>

        {/* Stage 01: Structured Brief Lines */}
        {safeStage === 0 && (
          <div className="space-y-3 py-5">
            <div className="h-3 w-2/5 rounded-full bg-ink/80" />
            <div className="h-2.5 w-full rounded-full bg-borderNeutral" />
            <div className="h-2.5 w-5/6 rounded-full bg-borderNeutral" />
            <div className="h-2.5 w-3/4 rounded-full bg-borderNeutral" />
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="h-10 rounded-[10px] border border-dashed border-ink/30 bg-warmCanvas/50" />
              <div className="h-10 rounded-[10px] border border-dashed border-ink/30 bg-warmCanvas/50" />
            </div>
          </div>
        )}

        {/* Stage 02: Wireframe Grid & Layout Blocks */}
        {safeStage === 1 && (
          <div className="grid grid-cols-12 gap-3 py-4">
            <div className="col-span-7 space-y-2.5">
              <div className="h-16 rounded-[10px] border border-ink/25 bg-warmCanvas/70" />
              <div className="h-3 w-3/4 rounded-full bg-borderNeutral" />
              <div className="h-3 w-1/2 rounded-full bg-borderNeutral" />
            </div>
            <div className="col-span-5 rounded-[10px] border border-dashed border-ink/35 bg-warmCanvas/50" />
            <div className="col-span-4 h-12 rounded-[10px] border border-ink/20 bg-warmCanvas/40" />
            <div className="col-span-4 h-12 rounded-[10px] border border-ink/20 bg-warmCanvas/40" />
            <div className="col-span-4 h-12 rounded-[10px] border border-ink/20 bg-warmCanvas/40" />
          </div>
        )}

        {/* Stage 03: Styled JUNXION-token UI Shell */}
        {safeStage === 2 && (
          <div className="py-4 space-y-3">
            <div className="rounded-[12px] bg-ink p-4 text-pureWhite space-y-2">
              <div className="h-2 w-16 rounded-full bg-electricLime" />
              <div className="h-3.5 w-3/4 rounded-full bg-warmCanvas/85" />
              <div className="h-7 w-28 rounded-full bg-electricLime" />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="h-12 rounded-[10px] border border-borderNeutral bg-warmCanvas" />
              <div className="h-12 rounded-[10px] border border-borderNeutral bg-warmCanvas" />
              <div className="h-12 rounded-[10px] border border-borderNeutral bg-warmCanvas" />
            </div>
          </div>
        )}

        {/* Stage 04: Launch & Handover Verification Badge */}
        {safeStage === 3 && (
          <div className="py-5 space-y-3">
            <div className="flex items-center gap-3 rounded-[14px] border border-ink bg-ink p-4 text-pureWhite">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-electricLime text-ink">
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="font-display text-sm font-bold text-pureWhite">
                  Verified launch &amp; handover
                </p>
                <p className="font-mono text-xs text-warmCanvas/75">
                  Responsive QA · SEO setup · Source delivered
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {['Code repo', 'Domains', 'Docs'].map((tag) => (
                <div
                  key={tag}
                  className="rounded-[10px] border border-borderNeutral bg-warmCanvas px-3 py-2 text-center font-mono text-xs font-medium text-ink"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PinnedAnatomyInner({
  trackProgress,
}: {
  trackProgress: ReturnType<typeof useMonotonicStepRail>['progress'];
}) {
  const reducedMotion = useReducedMotion();
  const rail = useMonotonicStepRail({
    externalProgress: trackProgress,
    stepCount: ANATOMY_STEPS.length,
    thresholds: [0.02, 0.28, 0.54, 0.78],
    reducedMotion,
  });

  const displayIdx = Math.max(0, rail.activeIndex);

  return (
    <Pinned>
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Structure
              </p>
              <h2
                id="how-a-case-study-reads-heading"
                className="font-section-h2 mt-3 font-bold text-ink"
              >
                Inside every case study.
              </h2>
            </div>

            <MonotonicStepRail
              steps={ANATOMY_STEPS}
              activeIndex={displayIdx}
              progress={rail.progress}
              tone="light"
            />
          </div>

          <div className="lg:col-span-6 space-y-4">
            <AnatomySchematicFrame stageIndex={displayIdx} />
            <div className="max-w-[340px] ml-auto rounded-[20px] border border-ink bg-ink p-2.5">
              <HairlineFigure
                kind="work-frames"
                externalActive={displayIdx}
                compact
                borderless
                ariaLabel="Layered architectural wireframe frames"
              />
            </div>
          </div>
        </div>
      </div>
    </Pinned>
  );
}

export function WorkAnatomyStory() {
  const isDesktop = useIsDesktop(1024);
  const reducedMotion = useReducedMotion();
  const mobileRef = useRef<HTMLDivElement>(null);

  const mobileRail = useMonotonicStepRail({
    targetRef: mobileRef,
    stepCount: ANATOMY_STEPS.length,
    thresholds: [0.05, 0.3, 0.56, 0.8],
    offset: ['start 85%', 'end 72%'],
    reducedMotion,
  });

  if (!isDesktop) {
    return (
      <div className="bg-ink">
        <section
          id="how-a-case-study-reads"
          aria-labelledby="how-a-case-study-reads-heading"
          className="scroll-mt-24 rounded-t-[28px] bg-pureWhite py-16 text-ink"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Structure
              </p>
              <h2
                id="how-a-case-study-reads-heading"
                className="font-section-h2 mt-3 font-bold text-ink"
              >
                Inside every case study.
              </h2>
            </div>

            <div ref={mobileRef} className="space-y-8">
              <MonotonicStepRail
                steps={ANATOMY_STEPS}
                activeIndex={mobileRail.activeIndex}
                progress={mobileRail.progress}
                tone="light"
              />
              <AnatomySchematicFrame stageIndex={Math.max(0, mobileRail.activeIndex)} />
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-ink">
      <section
        id="how-a-case-study-reads"
        aria-labelledby="how-a-case-study-reads-heading"
        className="scroll-mt-24 rounded-t-[32px] bg-pureWhite text-ink"
      >
        <ScrollTrack heightClass="lg:h-[220svh]">
          {(trackProgress) => <PinnedAnatomyInner trackProgress={trackProgress} />}
        </ScrollTrack>
      </section>
    </div>
  );
}
