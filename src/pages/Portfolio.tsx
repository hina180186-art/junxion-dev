import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Monitor, Smartphone } from 'lucide-react';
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
  const [viewportModes, setViewportModes] = useState<Record<string, 'desktop' | 'mobile'>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const getMode = (slug: string): 'desktop' | 'mobile' => viewportModes[slug] ?? 'desktop';

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Work — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* WORK HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-4">
                SELECTED WORK
              </span>

              <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-6">
                Four studio concepts.{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  Built like real projects.
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-[#66615A] max-w-2xl mb-10">
                Self-initiated concepts across four industries demonstrating custom typography, UI
                structure, and interactive conversion thinking—each clearly labelled as a studio
                concept.
              </p>
            </FadeUp>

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

      {/* ART-DIRECTED CONCEPT ARCHIVE LIST (#F2EDE2) */}
      <section className="py-20 md:py-28 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          {filteredProjects.map((project, idx) => {
            const currentMode = getMode(project.slug);
            const reverseDesktop = idx % 2 === 1;

            return (
              <FadeUp key={project.slug} delay={idx * 0.04}>
                <article className="group rounded-[26px] bg-white border border-[#E6E0D4] overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,15,13,0.07)] transition-all duration-200 hover:border-[#B54D28]/45">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Visual Art-Directed Showcase Column */}
                    <div
                      className={`lg:col-span-7 relative bg-[#EAE4D8] border-b lg:border-b-0 flex flex-col min-h-[300px] sm:min-h-[380px] lg:min-h-[430px] ${
                        reverseDesktop
                          ? 'lg:order-2 lg:border-l border-[#E6E0D4]'
                          : 'lg:order-1 lg:border-r border-[#E6E0D4]'
                      }`}
                    >
                      {/* Top Interactive Frame Controls */}
                      <div className="min-h-[48px] py-2 px-4 sm:px-5 bg-[#FAF8F3] border-b border-[#E6E0D4] flex flex-wrap items-center justify-between gap-2 shrink-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#161513] font-semibold">
                            {project.type}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap ${
                              project.status === 'live'
                                ? 'bg-[#123C2D] text-[#FAF8F3]'
                                : 'bg-[#F2EDE2] border border-[#E6E0D4] text-[#9A3F1F]'
                            }`}
                          >
                            {project.status === 'live' ? 'Live Client Build' : 'Studio Concept'}
                          </span>
                        </div>

                        {!project.image && (
                          <div
                            className="hidden sm:inline-flex items-center rounded-full border border-[#E6E0D4] bg-white p-0.5"
                            role="group"
                            aria-label={`Viewport mode for ${project.title}`}
                          >
                            <button
                              type="button"
                              aria-pressed={currentMode === 'desktop'}
                              onClick={() =>
                                setViewportModes((prev) => ({ ...prev, [project.slug]: 'desktop' }))
                              }
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                                currentMode === 'desktop'
                                  ? 'bg-[#0B0F0D] text-[#FAF8F3]'
                                  : 'text-[#66615A] hover:text-[#161513]'
                              }`}
                            >
                              <Monitor className="w-3 h-3" />
                              <span>Desktop</span>
                            </button>
                            <button
                              type="button"
                              aria-pressed={currentMode === 'mobile'}
                              onClick={() =>
                                setViewportModes((prev) => ({ ...prev, [project.slug]: 'mobile' }))
                              }
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                                currentMode === 'mobile'
                                  ? 'bg-[#0B0F0D] text-[#FAF8F3]'
                                  : 'text-[#66615A] hover:text-[#161513]'
                              }`}
                            >
                              <Smartphone className="w-3 h-3" />
                              <span>Mobile</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Responsive Coded Preview */}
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
                            {/* Mobile screen always gets full-clarity mobile composition */}
                            <div className="sm:hidden w-full h-[300px]">
                              <ConceptMockup id={project.slug} viewportMode="mobile" />
                            </div>
                            {/* Desktop/tablet toggles cleanly */}
                            <div className="hidden sm:block w-full h-[375px] lg:h-full min-h-[375px]">
                              <ConceptMockup id={project.slug} viewportMode={currentMode} />
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Case Study Editorial Summary Column */}
                    <div
                      className={`lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7 ${
                        reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-5">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] font-medium">
                              {project.category}
                            </span>
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              {project.paletteTokens.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-3 h-3 rounded-full border border-[#E6E0D4]"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>

                          <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#161513] tracking-[-0.03em]">
                            {project.title}
                          </h2>
                          <p className="mt-1.5 text-xs font-mono text-[#66615A]">
                            {project.visualDirection}
                          </p>
                        </div>

                        <div className="space-y-4 border-t border-[#E6E0D4] pt-4">
                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#66615A] block mb-1">
                              Challenge
                            </span>
                            <p className="text-sm text-[#161513] leading-relaxed">
                              {project.problem}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#66615A] block mb-1">
                              Solution
                            </span>
                            <p className="text-sm text-[#66615A] leading-relaxed">
                              {project.decision}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#66615A] block mb-2">
                              Concept Deliverables
                            </span>
                            <ul className="space-y-1.5">
                              {project.scope.slice(0, 3).map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs text-[#161513]"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#123C2D] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E6E0D4]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="group/link inline-flex items-center gap-2 min-h-[44px] py-2 text-base font-semibold text-[#B54D28] hover:text-[#9A3F1F] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28]"
                        >
                          <span>Inspect Concept</span>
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
            );
          })}
        </div>
      </section>

      {/* COMPACT DARK FINAL CTA MATCHING HOME SECTION 8 (#FAF8F3) */}
      <section className="py-16 md:py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0B0F0D] px-7 py-10 text-[#FAF8F3] shadow-[0_28px_70px_-20px_rgba(11,15,13,0.45)] md:px-12 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.6),transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.32),transparent_70%)] blur-2xl"
            />

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B996]">
                  YOUR PROJECT NEXT
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] leading-[1.12] text-[#FAF8F3] sm:text-3xl lg:text-[36px]">
                  Want this level of clarity applied to{' '}
                  <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                    your business?
                  </span>
                </h2>
              </div>

              <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B54D28] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F1E]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
