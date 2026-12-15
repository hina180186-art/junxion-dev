import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Monitor, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PROJECTS } from '../data/projects';
import { ConceptMockup } from '../components/ConceptVisuals';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { NotFound } from './PlaceholderPages';

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  if (projectIndex === -1) {
    return <NotFound />;
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Work',
        item: `${baseUrl}/work`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${baseUrl}/work/${project.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title={`${project.title} — JUNXION Digital Studio | Websites, Apps & AI Automation`}
        description={project.decision}
        jsonLd={breadcrumbJsonLd}
      />

      {/* TOP BAR & CASE STUDY HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-10 pb-14 sm:pt-14 sm:pb-18 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E6E0D4]">
            <div className="flex flex-col gap-2">
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#66615A]">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <Link to="/" className="hover:text-[#161513] underline underline-offset-4">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to="/work" className="hover:text-[#161513] underline underline-offset-4">
                      Work
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-[#161513] font-medium">
                    {project.title}
                  </li>
                </ol>
              </nav>

              <Link
                to="/work"
                className="group inline-flex items-center gap-2 min-h-[44px] py-2 text-sm font-semibold text-[#161513] hover:text-[#B54D28] transition-colors rounded w-fit"
              >
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.75}
                />
                <span>Back to All Work</span>
              </Link>
            </div>

            <span
              className={`font-mono text-xs uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full font-medium ${
                project.status === 'live'
                  ? 'bg-[#123C2D] text-[#FAF8F3]'
                  : 'bg-[#F2EDE2] border border-[#E6E0D4] text-[#9A3F1F]'
              }`}
            >
              {project.status === 'live' ? 'Live Client Project' : 'Studio Concept'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <FadeUp immediate>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
                  {project.category.toUpperCase()} · {project.type.toUpperCase()}
                </span>

                <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-5">
                  {project.title}
                </SplitHeadline>

                <p className="font-body-fluid text-[#66615A] max-w-2xl mb-6">
                  {project.decision}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  {project.status === 'live' && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors"
                    >
                      <span>Visit site</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                    </a>
                  )}

                  {project.status === 'concept' && (
                    <p className="inline-block rounded-xl bg-white border border-[#E6E0D4] px-4 py-2.5 text-sm text-[#66615A]">
                      Self-initiated studio concept. No client results or third-party metrics are
                      claimed.
                    </p>
                  )}
                </div>
              </FadeUp>
            </div>

            {/* Art Direction Specs Card */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E6E0D4] p-5 space-y-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#66615A] block">
                  ART DIRECTION
                </span>
                <p className="text-xs font-medium text-[#161513] mt-1">{project.visualDirection}</p>
              </div>
              <div className="border-t border-[#E6E0D4] pt-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#66615A] block">
                  TYPOGRAPHY SYSTEM
                </span>
                <p className="text-xs font-medium text-[#161513] mt-1">{project.typographyNote}</p>
              </div>
              <div className="border-t border-[#E6E0D4] pt-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#66615A]">
                  PALETTE
                </span>
                <div className="flex items-center gap-1.5">
                  {project.paletteTokens.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="w-4 h-4 rounded-full border border-[#E6E0D4]"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE RESPONSIVE SHOWCASE (#F2EDE2) */}
      <section className="py-14 sm:py-18 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-[26px] bg-white border border-[#E6E0D4] overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,15,13,0.1)]">
            <div className="min-h-[48px] px-4 sm:px-6 py-2 bg-[#FAF8F3] border-b border-[#E6E0D4] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#66615A]">
                {project.slug} // interactive concept
              </span>

              {!project.image && (
                <div
                  className="hidden sm:inline-flex items-center rounded-full border border-[#E6E0D4] bg-white p-0.5"
                  role="group"
                  aria-label="Preview viewport size"
                >
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'desktop'}
                    onClick={() => setViewportMode('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-[#0B0F0D] text-[#FAF8F3]'
                        : 'text-[#66615A] hover:text-[#161513]'
                    }`}
                  >
                    <Monitor className="w-3 h-3" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewportMode === 'mobile'}
                    onClick={() => setViewportMode('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase transition-colors ${
                      viewportMode === 'mobile'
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

            <div className="h-[320px] sm:h-[420px] md:h-[470px] w-full overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} visual showcase`}
                  loading="lazy"
                  width={1280}
                  height={760}
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <div className="sm:hidden w-full h-full">
                    <ConceptMockup id={project.slug} viewportMode="mobile" />
                  </div>
                  <div className="hidden sm:block w-full h-full">
                    <ConceptMockup id={project.slug} viewportMode={viewportMode} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 01 // THE CHALLENGE & DIRECTION (#FAF8F3) */}
      <section className="py-20 md:py-24 bg-[#FAF8F3] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium block mb-3">
                01 // THE CHALLENGE
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
                Why it{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  matters.
                </span>
              </SplitHeadline>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FadeUp>
                <div className="h-full rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block">
                    CORE FRICTION
                  </span>
                  <p className="font-body-fluid text-[#161513] leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              </FadeUp>

              <FadeUp delay={0.05}>
                <div className="h-full rounded-2xl bg-[#F2EDE2] border border-[#E6E0D4] p-7 sm:p-8 space-y-3">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A3F1F] block">
                    ARCHITECTURAL DIRECTION
                  </span>
                  <p className="font-body-fluid text-[#161513] leading-relaxed">
                    {project.decision}
                  </p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* 02 // DESIGN & ARCHITECTURE DECISIONS (#F2EDE2) */}
      <section className="py-20 md:py-24 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-3">
              02 // DESIGN &amp; ARCHITECTURE DECISIONS
            </span>
            <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
              Built around{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                clear intent.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.decisions.map((item, idx) => (
              <FadeUp key={item} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-white border border-[#E6E0D4] p-7 flex flex-col justify-between gap-6">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium">
                    0{idx + 1}
                  </span>
                  <p className="font-body-fluid text-[#161513] leading-relaxed">{item}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // PROTOTYPE SCOPE & STACK (#FAF8F3) */}
      <section className="py-20 md:py-24 bg-[#FAF8F3] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E6E0D4] p-7 sm:p-10 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium block mb-3">
                  03 // PROTOTYPE SCOPE &amp; STACK
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#161513]">
                  What is represented in this build
                </h2>
              </div>

              <ul className="space-y-3.5 pt-2 border-t border-[#E6E0D4]">
                {project.scope.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#161513]"
                  >
                    <Check
                      className="w-4 h-4 text-[#B54D28] shrink-0 mt-1"
                      strokeWidth={2}
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block">
                  BUILT WITH
                </span>
                <p className="font-sans text-xl sm:text-2xl font-bold leading-snug text-[#FAF8F3]">
                  {project.builtWith}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                <p className="text-sm text-[#A3ABA7] leading-relaxed">
                  {project.status === 'concept'
                    ? 'Self-initiated concept prototype built in code to demonstrate UX structure, responsive framing, and visual direction.'
                    : 'Delivered custom build using modern web engineering.'}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                  <span className="font-mono uppercase tracking-[0.14em] text-[#D4B996]">
                    Related service:
                  </span>
                  <Link
                    to={project.relatedService.href}
                    className="font-semibold text-[#FAF8F3] hover:text-[#D4B996] underline underline-offset-4 transition-colors"
                  >
                    {project.relatedService.label} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM NAVIGATION (#F2EDE2) */}
      <section className="py-16 bg-[#F2EDE2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block mb-1.5">
              NEXT CONCEPT
            </span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="group inline-flex items-center gap-2 min-h-[44px] py-2 font-sans text-xl sm:text-2xl font-bold text-[#161513] hover:text-[#B54D28] transition-colors rounded"
            >
              <span>{nextProject.title}</span>
              <ArrowRight
                className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200 shrink-0"
          >
            <span>Start a Similar Project</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
