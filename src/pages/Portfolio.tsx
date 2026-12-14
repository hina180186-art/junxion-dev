import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/projects';
import { ConceptMockup } from '../components/ConceptVisuals';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'SaaS',
  'Healthcare',
  'Fitness',
  'Hospitality',
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Work — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* WORK HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
                SELECTED WORK
              </span>

              <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-6">
                Four studio concepts.{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  Built like real projects.
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-[#66615A] max-w-2xl mb-10">
                These are self-initiated concepts that show how I think and build. Each started with
                a business problem.
              </p>
            </FadeUp>

            {/* Accessible Filter Bar + Live Count */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2.5"
              >
                {FILTER_OPTIONS.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 min-h-[44px] rounded-full text-xs sm:text-sm font-mono uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] ${
                        isActive
                          ? 'bg-[#B54D28] text-[#FAF8F3] font-medium'
                          : 'bg-white border border-[#E6E0D4] text-[#161513] hover:bg-[#F2EDE2]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A]"
              >
                Showing {filteredProjects.length}{' '}
                {filteredProjects.length === 1 ? 'project' : 'projects'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONCEPT ARCHIVE LIST (#F2EDE2) */}
      <section className="py-24 md:py-32 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {filteredProjects.map((project, idx) => (
            <FadeUp key={project.slug} delay={idx * 0.04}>
              <article className="group rounded-3xl bg-white border border-[#E6E0D4] overflow-hidden shadow-[0_20px_50px_-15px_rgba(22,21,19,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/45">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Visual Showcase Column */}
                  <div className="lg:col-span-7 relative bg-[#EAE4D8] border-b lg:border-b-0 lg:border-r border-[#E6E0D4] min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] flex flex-col">
                    {/* Top Frame Metadata Bar */}
                    <div className="min-h-[44px] py-2 px-4 sm:px-5 bg-[#FAF8F3] border-b border-[#E6E0D4] flex flex-wrap items-center justify-between gap-2 shrink-0">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#161513] font-medium whitespace-nowrap">
                        {project.type}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {project.image && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A] whitespace-nowrap">
                            Sample data
                          </span>
                        )}
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap ${
                            project.status === 'live'
                              ? 'bg-[#123C2D] text-[#FAF8F3]'
                              : 'bg-white border border-[#E6E0D4] text-[#B54D28]'
                          }`}
                        >
                          {project.status === 'live' ? 'Live Project' : 'Studio Concept'}
                        </span>
                      </div>
                    </div>

                    {/* Responsive Visual Body */}
                    <div className="relative flex-1 overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt ?? `${project.title} showcase`}
                          loading="lazy"
                          width={1200}
                          height={800}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          {/* Mobile (< 768px): single clean device preview */}
                          <div className="md:hidden w-full h-[260px]">
                            <ConceptMockup id={project.slug} />
                          </div>

                          {/* Desktop (>= 768px): framed desktop preview + responsive mobile frame */}
                          <div className="hidden md:block relative w-full h-full min-h-[350px] p-5 sm:p-6">
                            <div className="w-[88%] h-[320px] rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-md bg-white">
                              <ConceptMockup id={project.slug} />
                            </div>

                            {/* Scaled companion mobile viewport frame (Sample tag suppressed to ensure 1 tag per card) */}
                            <div
                              aria-hidden="true"
                              className="absolute right-5 bottom-4 w-[166px] h-[230px] rounded-[22px] bg-[#0B0F0D] p-2 border border-white/15 shadow-[0_24px_48px_-12px_rgba(11,15,13,0.45)]"
                            >
                              <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#FAF8F3]">
                                <div
                                  style={{
                                    width: '320px',
                                    height: '450px',
                                    transform: 'scale(0.468)',
                                    transformOrigin: 'top left',
                                  }}
                                >
                                  <ConceptMockup id={project.slug} showSampleTag={false} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Case Study Summary Column */}
                  <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
                    <div className="space-y-6">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] font-medium block mb-2">
                          {project.category}
                        </span>
                        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#161513] tracking-[-0.03em]">
                          {project.title}
                        </h2>
                      </div>

                      <div className="space-y-4 border-t border-[#E6E0D4] pt-5">
                        <div>
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block mb-1">
                            Problem
                          </span>
                          <p className="text-sm text-[#161513] leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block mb-1">
                            Decision
                          </span>
                          <p className="text-sm text-[#66615A] leading-relaxed">
                            {project.decision}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block mb-1">
                            Built With
                          </span>
                          <p className="text-xs font-mono text-[#161513] leading-relaxed">
                            {project.builtWith}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E6E0D4]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-2 min-h-[44px] py-2 text-base font-semibold text-[#B54D28] hover:text-[#9A3F1F] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
                      >
                        <span>View Case</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
                          strokeWidth={1.75}
                        />
                      </Link>

                      {project.status === 'live' && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#161513] hover:text-[#B54D28] transition-colors rounded"
                        >
                          <span>Visit site</span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CLOSING FLOATING DARK CTA CARD ON IVORY (#FAF8F3) */}
      <section className="py-24 md:py-32 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] px-6 py-14 sm:px-14 sm:py-20 text-center">
            <div className="max-w-2xl mx-auto">
              <FadeUp>
                <h2 className="font-section-h2 text-[#FAF8F3] mb-6">
                  Want this level of thinking applied to{' '}
                  <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                    your business?
                  </span>
                </h2>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
