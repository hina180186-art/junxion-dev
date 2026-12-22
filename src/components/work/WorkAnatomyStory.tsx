import { useState } from 'react';
import { Check } from 'lucide-react';
import { HairlineFigure } from '../ui/HairlineFigure';

const ANATOMY_STEPS = [
  {
    num: '01',
    stageLabel: 'Scope brief',
    title: 'The brief',
    description: 'The business goal, target customers, and project scope before design begins.',
  },
  {
    num: '02',
    stageLabel: 'Layout architecture',
    title: 'The approach',
    description: 'Information architecture, visual direction, and key technical decisions.',
  },
  {
    num: '03',
    stageLabel: 'Production UI & speed build',
    title: 'The build',
    description: 'Clean custom development, workflows, and responsive checks across devices.',
  },
  {
    num: '04',
    stageLabel: 'Launch & client handover',
    title: 'The outcome',
    description: 'What shipped at launch, complete code handover, and documented results.',
  },
] as const;

function AnatomySchematicFrame({ stageIndex }: { stageIndex: number }) {
  const safeStage = Math.max(0, Math.min(3, stageIndex));
  const meta = ANATOMY_STEPS[safeStage];

  return (
    <div className="rounded-[24px] border border-borderNeutral bg-warmCanvas p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderNeutral pb-3">
        <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
          {meta.stageLabel}
        </span>
        <span className="rounded-full border border-borderNeutral bg-pureWhite px-3 py-1 font-mono text-xs uppercase tracking-technical text-ink/70">
          Illustrative · Not a client project
        </span>
      </div>

      <div className="rounded-[18px] border border-ink/15 bg-pureWhite p-5 sm:p-6 min-h-[260px] flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-borderNeutral" />
            <span className="h-2.5 w-2.5 rounded-full bg-borderNeutral" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink" />
          </div>
          <span className="font-mono text-xs text-ink/70 tabular-nums">
            {meta.num} / 04
          </span>
        </div>

        {safeStage === 0 && (
          <div className="space-y-3 py-5">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              Written Scope Checklist
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                'Business objective',
                'Target pages & flows',
                'WhatsApp / form intake',
                'Fixed quote & schedule',
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-center gap-2 rounded-[10px] border border-borderNeutral bg-warmCanvas/60 px-3 py-2 text-xs font-medium text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {safeStage === 1 && (
          <div className="grid grid-cols-12 gap-3 py-4">
            <div className="col-span-7 space-y-2.5">
              <div className="h-16 rounded-[10px] border border-ink/25 bg-warmCanvas/70 flex items-center px-3 font-mono text-xs text-ink/70">
                Hero + Primary CTA
              </div>
              <div className="h-3 w-3/4 rounded-full bg-borderNeutral" />
              <div className="h-3 w-1/2 rounded-full bg-borderNeutral" />
            </div>
            <div className="col-span-5 rounded-[10px] border border-dashed border-ink/35 bg-warmCanvas/50 flex items-center justify-center p-2 font-mono text-xs text-ink/70 text-center">
              Visual showcase
            </div>
            {['Offer', 'Proof', 'Action'].map((blk) => (
              <div
                key={blk}
                className="col-span-4 h-12 rounded-[10px] border border-ink/20 bg-warmCanvas/40 flex items-center justify-center font-mono text-xs text-ink/75"
              >
                {blk}
              </div>
            ))}
          </div>
        )}

        {safeStage === 2 && (
          <div className="py-4 space-y-3">
            <div className="rounded-[12px] bg-ink p-4 text-pureWhite space-y-2">
              <div className="flex items-center justify-between">
                <span className="h-2 w-16 rounded-full bg-electricLime" />
                <span className="font-mono text-xs text-warmCanvas/70">React + TS</span>
              </div>
              <div className="h-3.5 w-3/4 rounded-full bg-warmCanvas/85" />
              <div className="inline-flex rounded-full bg-electricLime px-3 py-1 text-xs font-semibold text-ink">
                Start a Project
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {['360px QA', 'SEO meta', 'Fast LCP'].map((tag) => (
                <div
                  key={tag}
                  className="rounded-[10px] border border-borderNeutral bg-warmCanvas px-2.5 py-2 text-center font-mono text-xs font-medium text-ink"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}

        {safeStage === 3 && (
          <div className="py-5 space-y-3">
            <div className="flex items-center gap-3 rounded-[14px] border border-ink bg-ink p-4 text-pureWhite">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-electricLime text-ink">
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <div className="space-y-0.5">
                <p className="font-display text-sm font-bold text-pureWhite">
                  Verified launch &amp; handover
                </p>
                <p className="font-mono text-xs text-warmCanvas/75">
                  Responsive QA · SEO setup · Source delivered
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {['Git repo', 'Domains', 'Docs'].map((tag) => (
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

export function WorkAnatomyStory() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="bg-ink">
      <section
        id="how-a-case-study-reads"
        aria-labelledby="how-a-case-study-reads-heading"
        className="scroll-mt-24 rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite py-16 md:py-24 text-ink"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Single-Number Interactive 01–04 List (Zero Double Numbers, Zero Tall Void) */}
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
                <p className="mt-3 text-base text-ink/75 leading-relaxed max-w-[54ch]">
                  Select any stage to preview how finished launches are documented — from initial
                  scope through verified handover.
                </p>
              </div>

              <div className="space-y-3">
                {ANATOMY_STEPS.map((step, idx) => {
                  const isActive = idx === activeIdx;
                  const isComplete = idx <= activeIdx;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`w-full rounded-[20px] border p-5 text-left flex items-start gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                        isActive
                          ? 'border-ink bg-warmCanvas shadow-card'
                          : 'border-borderNeutral bg-pureWhite hover:border-ink/40'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-bold tabular-nums transition-colors ${
                          isComplete
                            ? 'border-ink bg-electricLime text-ink'
                            : 'border-borderNeutral bg-pureWhite text-ink/70'
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink/75 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Cleanly Contained Schematic + Hairline Frames */}
            <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-28">
              <AnatomySchematicFrame stageIndex={activeIdx} />
              <div className="max-w-[320px] ml-auto rounded-[20px] border border-ink bg-ink p-2.5 hidden sm:block">
                <HairlineFigure
                  kind="work-frames"
                  externalActive={activeIdx}
                  compact
                  borderless
                  ariaLabel="Layered architectural wireframe frames"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
