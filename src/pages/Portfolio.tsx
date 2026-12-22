import {
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useDesktopFinePointer, useReducedMotion } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';
import { ProjectCard } from '../components/work/ProjectCard';
import { ProjectVisualSurface } from '../components/work/ProjectVisualSurface';
import { WorkAnatomyStory } from '../components/work/WorkAnatomyStory';
import { FinalCtaBand } from '../components/home/FinalCtaBand';
import {
  getSlots,
  isWorkVisible,
  type Project,
  type ProjectLabel,
  publishedCount,
  WORK_PROJECTS,
} from '../data/work';

const WORK_SEO_DESCRIPTION =
  'Explore JUNXION Digital Studio case studies and upcoming builds across custom websites, web applications, brand identity systems, and WhatsApp automation.';

type ViewMode = 'index' | 'grid';

const FILTER_OPTIONS: Array<{ label: string; value: 'ALL' | ProjectLabel }> = [
  { label: 'All', value: 'ALL' },
  { label: 'Build', value: 'BUILD' },
  { label: 'Brand', value: 'BRAND' },
  { label: 'Grow', value: 'GROW' },
];

const TICKER_ITEMS = ['BUILD', 'BRAND', 'GROW'];

const WORK_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Work', item: 'https://junxion.dev/work' },
  ],
};

export function Portfolio() {
  const reducedMotion = useReducedMotion();
  const finePointer = useDesktopFinePointer();
  const [viewMode, setViewMode] = useState<ViewMode>('index');
  const [activeFilter, setActiveFilter] = useState<'ALL' | ProjectLabel>('ALL');

  const hasFilterBar = publishedCount >= 4;
  const hasViewToggle = publishedCount >= 3;
  const activeViewMode: ViewMode = hasViewToggle ? viewMode : 'index';
  const allSlots = useMemo(() => getSlots(2), []);

  const visibleProjects = useMemo(() => {
    if (!hasFilterBar || activeFilter === 'ALL') {
      return allSlots;
    }
    return WORK_PROJECTS.filter(
      (project) => project.status === 'live' && project.label === activeFilter
    );
  }, [hasFilterBar, activeFilter, allSlots]);

  // Damped pointer-following preview state (CSS custom properties only)
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reducedPreviewTop, setReducedPreviewTop] = useState<number>(12);

  const activePreviewProject: Project | null =
    hoveredIdx !== null && visibleProjects[hoveredIdx] ? visibleProjects[hoveredIdx] : null;

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stopPreviewLoop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  };

  const startDampedLoop = () => {
    if (rafRef.current || reducedMotion || !finePointer) return;

    const tick = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;
      currentPos.current.x += dx * 0.18;
      currentPos.current.y += dy * 0.18;

      if (previewRef.current) {
        previewRef.current.style.setProperty('--preview-x', `${currentPos.current.x.toFixed(1)}px`);
        previewRef.current.style.setProperty('--preview-y', `${currentPos.current.y.toFixed(1)}px`);
      }

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const updateTargetFromCoordinates = (relX: number, relY: number) => {
    const container = listRef.current;
    if (!container) return;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const previewW = 320;
    const previewH = 220;

    // Keep preview cleanly in the center-right lane between the left title and right metadata
    const minLaneX = Math.max(width * 0.42, 360);
    const maxLaneX = Math.max(minLaneX, width - previewW - 210);
    const clampedX = Math.min(Math.max(relX - previewW * 0.25, minLaneX), maxLaneX);
    const clampedY = Math.min(Math.max(relY - previewH * 0.45, 8), Math.max(8, height - previewH - 12));

    targetPos.current = { x: clampedX, y: clampedY };
    if (hoveredIdx === null) {
      currentPos.current = { x: clampedX, y: clampedY };
      if (previewRef.current) {
        previewRef.current.style.setProperty('--preview-x', `${clampedX.toFixed(1)}px`);
        previewRef.current.style.setProperty('--preview-y', `${clampedY.toFixed(1)}px`);
      }
    }
    startDampedLoop();
  };

  const handleListMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!finePointer || reducedMotion || !listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    updateTargetFromCoordinates(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handleRowActivate = (idx: number, rowEl: HTMLElement | null) => {
    setHoveredIdx(idx);
    if (!listRef.current || !rowEl) return;
    const listRect = listRef.current.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    const rowCenterY = rowRect.top - listRect.top + rowRect.height * 0.5;

    if (reducedMotion) {
      const clampedTop = Math.min(
        Math.max(rowCenterY - 110, 8),
        Math.max(8, listRect.height - 228)
      );
      setReducedPreviewTop(clampedTop);
    } else if (finePointer && hoveredIdx === null) {
      const minLaneX = Math.max(listRect.width * 0.42, 360);
      const maxLaneX = Math.max(minLaneX, listRect.width - 320 - 210);
      const previewX = Math.min(Math.max(listRect.width * 0.5, minLaneX), maxLaneX);
      const previewY = Math.min(Math.max(rowCenterY - 110, 8), Math.max(8, listRect.height - 228));
      currentPos.current = { x: previewX, y: previewY };
      targetPos.current = { x: previewX, y: previewY };
      if (previewRef.current) {
        previewRef.current.style.setProperty('--preview-x', `${previewX.toFixed(1)}px`);
        previewRef.current.style.setProperty('--preview-y', `${previewY.toFixed(1)}px`);
      }
    }
  };

  const handleListLeave = () => {
    setHoveredIdx(null);
    stopPreviewLoop();
  };

  const handleTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const next: ViewMode = viewMode === 'index' ? 'grid' : 'index';
      setViewMode(next);
      const nextBtn = e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(
        `[data-view-tab="${next}"]`
      );
      nextBtn?.focus();
    }
  };

  const handleAnatomyScroll = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('how-a-case-study-reads');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const floatingPreviewStyle: CSSProperties = reducedMotion
    ? { top: `${reducedPreviewTop}px`, right: '210px' }
    : { transform: 'translate3d(var(--preview-x, 0px), var(--preview-y, 0px), 0)' };

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Our Work | Websites & Systems — JUNXION Gujranwala"
        description={WORK_SEO_DESCRIPTION}
        canonicalPath="/work"
        noIndex={!isWorkVisible}
        jsonLd={WORK_BREADCRUMB_SCHEMA}
      />

      {/* 1. DARK GALLERY HERO ("Work.") */}
      <section
        aria-labelledby="work-hero-heading"
        className="relative flex min-h-[70svh] flex-col justify-between overflow-x-clip bg-ink pt-8 text-pureWhite lg:min-h-[78svh] lg:pt-12"
      >
        {/* Faint pureWhite architectural grid + soft bottom-right electricLime radial aura */}
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(620px circle at 90% 84%, rgba(215, 243, 106, 0.16), transparent 68%)',
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pb-10 sm:px-8 sm:pb-12">
          {/* Top Mono Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pureWhite/15 pb-4 font-mono text-xs uppercase tracking-technical text-pureWhite/70">
            <span>INDEX / CASE STUDIES</span>
          </div>

          {/* Giant Display Wordmark Headline */}
          <div className="pt-8 pb-6 sm:pt-12 sm:pb-8">
            <div className="overflow-hidden pb-3 pt-1">
              <motion.h1
                id="work-hero-heading"
                aria-label="Work."
                initial={reducedMotion ? false : { y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(4.5rem,22vw,18rem)] font-bold leading-[0.88] tracking-[-0.045em] text-pureWhite"
              >
                Work
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scale: 1, opacity: 1 }}
                  animate={
                    reducedMotion
                      ? undefined
                      : { scale: [1, 1.24, 1], opacity: [1, 0.72, 1] }
                  }
                  transition={{ delay: 0.72, duration: 0.65, ease: 'easeInOut' }}
                  className="inline-block origin-bottom text-electricLime"
                >
                  .
                </motion.span>
              </motion.h1>
            </div>

            {/* Statement + Actions Two-Column Split */}
            <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:mt-8 lg:grid-cols-12">
              <p className="max-w-[46ch] text-base leading-relaxed text-pureWhite/80 sm:text-lg lg:col-span-7">
                Real client projects will appear here as we launch them. Every case study shows
                the brief, the approach, the build and the outcome.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:col-span-5 lg:justify-end">
                <Link
                  to="/contact"
                  className="btn-shine-sweep inline-flex min-h-[48px] items-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#how-a-case-study-reads"
                  onClick={handleAnatomyScroll}
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-pureWhite/85 underline decoration-pureWhite/35 underline-offset-4 transition-colors hover:text-electricLime hover:decoration-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  Inside every case study
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Thin Horizontal Ticker (CSS loop ~40s, pauses on hover, static on reduced motion) */}
        <div
          aria-hidden="true"
          className="work-ticker-wrap relative overflow-hidden border-y border-pureWhite/15 bg-ink/80 py-3 font-mono text-xs uppercase tracking-technical text-pureWhite/70"
        >
          <div className="animate-work-ticker">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {[0, 1, 2, 3].map((rep) => (
                  <div key={rep} className="flex shrink-0 items-center">
                    {TICKER_ITEMS.map((item) => (
                      <span key={`${dup}-${rep}-${item}`} className="inline-flex items-center">
                        <span className="px-4">{item}</span>
                        <span className="text-electricLime">-</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CONTROLS + INDEX / GRID GALLERY */}
      <section
        aria-labelledby="work-case-studies-heading"
        className="relative bg-ink py-14 text-pureWhite md:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Controls Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <h2
                id="work-case-studies-heading"
                className="font-mono text-xs font-semibold uppercase tracking-technical text-pureWhite/80"
              >
                Case studies
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Discipline filter only shown once 4 or more live projects exist */}
              {hasFilterBar && (
                <div
                  role="group"
                  aria-label="Filter projects by discipline"
                  className="flex flex-wrap gap-1.5"
                >
                  {FILTER_OPTIONS.map((opt) => {
                    const isActive = activeFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setActiveFilter(opt.value)}
                        aria-pressed={isActive}
                        className={`min-h-[40px] rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-technical transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                          isActive
                            ? 'border-electricLime bg-electricLime text-ink font-semibold'
                            : 'border-pureWhite/20 bg-softGraphite/60 text-pureWhite/80 hover:border-pureWhite/45 hover:text-pureWhite'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* View Mode Toggle: Index | Grid (shown only with 3 or more live projects) */}
              {hasViewToggle && (
                <div
                  role="tablist"
                  aria-label="Case study layout"
                  className="inline-flex rounded-full border border-pureWhite/15 bg-softGraphite/70 p-1"
                >
                  <button
                    id="work-tab-index"
                    data-view-tab="index"
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'index'}
                    aria-controls="work-view-panel"
                    tabIndex={viewMode === 'index' ? 0 : -1}
                    onClick={() => setViewMode('index')}
                    onKeyDown={handleTabKeyDown}
                    className={`min-h-[36px] rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-technical transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                      viewMode === 'index'
                        ? 'bg-electricLime font-semibold text-ink'
                        : 'text-pureWhite/75 hover:text-pureWhite'
                    }`}
                  >
                    Index
                  </button>
                  <button
                    id="work-tab-grid"
                    data-view-tab="grid"
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'grid'}
                    aria-controls="work-view-panel"
                    tabIndex={viewMode === 'grid' ? 0 : -1}
                    onClick={() => setViewMode('grid')}
                    onKeyDown={handleTabKeyDown}
                    className={`min-h-[36px] rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-technical transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                      viewMode === 'grid'
                        ? 'bg-electricLime font-semibold text-ink'
                        : 'text-pureWhite/75 hover:text-pureWhite'
                    }`}
                  >
                    Grid
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            id="work-view-panel"
            role={hasViewToggle ? 'tabpanel' : undefined}
            aria-labelledby={
              hasViewToggle
                ? activeViewMode === 'index'
                  ? 'work-tab-index'
                  : 'work-tab-grid'
                : undefined
            }
          >
            {activeViewMode === 'index' ? (
              <div
                ref={listRef}
                onMouseMove={handleListMouseMove}
                onMouseLeave={handleListLeave}
                className="relative"
              >
                {/* Floating Desktop Glass Preview (fine pointer only) */}
                {finePointer && (
                  <div
                    ref={previewRef}
                    aria-hidden="true"
                    style={floatingPreviewStyle}
                    className={`pointer-events-none absolute left-0 top-0 z-30 hidden h-[220px] w-[320px] overflow-hidden rounded-card-lg border border-pureWhite/25 bg-ink shadow-floating lg:block ${
                      reducedMotion
                        ? 'transition-opacity duration-150'
                        : 'transition-opacity duration-200'
                    } ${
                      activePreviewProject
                        ? 'opacity-100'
                        : 'opacity-0'
                    }`}
                  >
                    {activePreviewProject && (
                      <ProjectVisualSurface
                        project={activePreviewProject}
                        mode="preview"
                        reducedMotion={reducedMotion}
                        animateHover={false}
                      />
                    )}
                  </div>
                )}

                <ol className="border-t border-pureWhite/15">
                  {visibleProjects.map((project, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    const isLiveClickable = project.status === 'live' && Boolean(project.href);
                    const isHovered = hoveredIdx === idx;

                    const rowContent = (
                      <div
                        onMouseEnter={(e) => {
                          if (finePointer) {
                            handleRowActivate(idx, e.currentTarget);
                          }
                        }}
                        className={`group flex items-center justify-between gap-4 border-b border-pureWhite/15 py-5 transition-colors duration-200 sm:gap-6 sm:py-7 lg:py-8 ${
                          isHovered ? 'bg-pureWhite/[0.04]' : ''
                        }`}
                      >
                        {/* Left: Mobile stacked meta+title; Desktop single-line dash + number + title */}
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-2 lg:hidden">
                            <span className="font-mono text-xs text-pureWhite/70">{num}</span>
                            <span aria-hidden="true" className="text-pureWhite/35">
                              /
                            </span>
                            <span className="font-mono text-xs uppercase tracking-technical text-pureWhite/80">
                              {project.label}
                            </span>
                            {project.status === 'coming-soon' && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-pureWhite/20 bg-softGraphite/85 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-technical text-pureWhite">
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-electricLime"
                                />
                                <span>Coming soon</span>
                              </span>
                            )}
                          </div>

                          <div className="flex min-w-0 items-center gap-4 lg:gap-5">
                            <span
                              aria-hidden="true"
                              className={`hidden h-[2px] shrink-0 bg-electricLime transition-all duration-300 lg:inline-block ${
                                isHovered ? 'w-5 opacity-100' : 'w-0 opacity-0'
                              }`}
                            />
                            <span
                              className={`hidden font-mono text-sm transition-colors duration-200 lg:inline ${
                                isHovered ? 'text-electricLime' : 'text-pureWhite/65'
                              }`}
                            >
                              {num}
                            </span>
                            <h3
                              className={`font-display text-[clamp(1.6rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-editorial text-pureWhite ${
                                reducedMotion
                                  ? ''
                                  : 'transition-transform duration-300 ease-out'
                              } ${isHovered && !reducedMotion ? 'lg:translate-x-3' : ''}`}
                            >
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        {/* Right: Desktop meta/status + Touch/Small-screen glass thumbnail */}
                        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                          {project.status === 'live' && (project.industry || project.year) && (
                            <span className="hidden font-mono text-xs uppercase tracking-technical text-pureWhite/70 md:inline">
                              {[project.industry, project.year].filter(Boolean).join(' · ')}
                            </span>
                          )}

                          <span className="hidden font-mono text-xs uppercase tracking-technical text-pureWhite/75 lg:inline">
                            {project.label}
                          </span>

                          {project.status === 'coming-soon' ? (
                            <span className="hidden items-center gap-2 rounded-full border border-pureWhite/20 bg-softGraphite/85 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-technical text-pureWhite lg:inline-flex">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-electricLime"
                              />
                              <span>Coming soon</span>
                            </span>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-pureWhite/25 text-pureWhite transition-colors group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink"
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          )}

                          {/* Touch / Small Screen Glass Thumbnail (88x64px) */}
                          {!finePointer && (
                            <div className="h-[64px] w-[88px] shrink-0 overflow-hidden rounded-control border border-pureWhite/20">
                              <ProjectVisualSurface
                                project={project}
                                mode="thumb"
                                reducedMotion={reducedMotion}
                                animateHover={false}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );

                    return (
                      <li key={`${project.label}-${project.title}-${idx}`} data-index-row={num}>
                        {isLiveClickable && project.href ? (
                          <Link
                            to={project.href}
                            onFocus={(e) => handleRowActivate(idx, e.currentTarget)}
                            onBlur={() => setHoveredIdx(null)}
                            className="block rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                          >
                            {rowContent}
                          </Link>
                        ) : (
                          rowContent
                        )}
                      </li>
                    );
                  })}

                  {/* Bottom Call-to-Action Row inside Index */}
                  <li data-index-cta="true">
                    <Link
                      to="/contact"
                      onMouseEnter={() => {
                        setHoveredIdx(null);
                        stopPreviewLoop();
                      }}
                      className="group flex items-center justify-between gap-4 border-b border-electricLime/40 py-7 transition-colors hover:bg-electricLime/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime sm:gap-6 sm:py-9"
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                        <span className="font-mono text-xs uppercase tracking-technical text-electricLime sm:text-sm">
                          + Next
                        </span>
                        <h3
                          className={`truncate font-display text-[clamp(1.75rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-editorial text-electricLime ${
                            reducedMotion
                              ? ''
                              : 'transition-transform duration-300 ease-out group-hover:translate-x-3'
                          }`}
                        >
                          Your project
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                        <span className="hidden font-mono text-xs uppercase tracking-technical text-pureWhite/80 transition-colors group-hover:text-electricLime sm:inline">
                          Start a brief
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-electricLime bg-electricLime/15 text-electricLime transition-colors group-hover:bg-electricLime group-hover:text-ink"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                    </Link>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project, idx) => (
                  <ProjectCard
                    key={`${project.label}-${project.title}-${idx}`}
                    project={project}
                    index={idx}
                    variant="standard"
                    surface="pureWhite"
                    headingAs="h3"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. PINNED VISUAL ANATOMY STORY ("Inside every case study") */}
      <WorkAnatomyStory />

      {/* 4. PARAMETERISED LIME CTA BAND WITH MINI BRIEF CARD */}
      <FinalCtaBand
        eyebrow="Work together"
        heading={
          <>
            Let&apos;s scope your{' '}
            <span className="font-serif font-normal italic">build.</span>
          </>
        }
        copy="Send a brief here or message directly on WhatsApp. Expect a clear reply and written fixed quote within 24 hours."
      />
    </div>
  );
}
