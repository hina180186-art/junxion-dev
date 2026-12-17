import { useState } from 'react';
import type { Project } from '../../data/work';

export interface ProjectVisualSurfaceProps {
  project: Project;
  mode?: 'card' | 'preview' | 'thumb';
  reducedMotion: boolean;
  animateHover?: boolean;
}

/**
 * Shared visual frame used inside ProjectCard (card), /work Index desktop hover
 * floating preview (preview), and /work Index mobile row thumbnail (thumb).
 */
export function ProjectVisualSurface({
  project,
  mode = 'card',
  reducedMotion,
  animateHover = false,
}: ProjectVisualSurfaceProps) {
  const [imageError, setImageError] = useState(false);
  const isLiveWithImage = project.status === 'live' && Boolean(project.image) && !imageError;

  const isThumb = mode === 'thumb';
  const showInteractiveMotion = animateHover && !reducedMotion && !isThumb;

  if (isLiveWithImage) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-ink">
        <picture className="block h-full w-full">
          {project.imageAvifSrcSet && (
            <source
              type="image/avif"
              srcSet={project.imageAvifSrcSet}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 48vw, 680px"
            />
          )}
          {project.imageWebpSrcSet && (
            <source
              type="image/webp"
              srcSet={project.imageWebpSrcSet}
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 48vw, 680px"
            />
          )}
          <img
            src={project.image}
            alt={isThumb ? '' : (project.imageAlt ?? `${project.title} project preview`)}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover ${
              showInteractiveMotion ? 'transition-transform duration-500 group-hover:scale-[1.03]' : ''
            }`}
          />
        </picture>

        {!isThumb && (
          <div className="glass-pill-frosted absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-control border border-pureWhite/20 px-3.5 py-2 text-pureWhite">
            <span className="truncate font-display text-sm font-semibold">{project.title}</span>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-technical text-electricLime">
              {project.label}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-ink via-ink to-softGraphite"
    >
      {/* Two clearly visible electricLime ambient blobs with zero dark overlay above them */}
      <span
        className={`pointer-events-none absolute rounded-full bg-electricLime/40 ${
          isThumb
            ? '-right-2 -top-2 h-12 w-12 blur-[14px]'
            : '-right-8 -top-10 h-40 w-40 blur-[46px] sm:h-52 sm:w-52 sm:blur-[70px]'
        } ${
          showInteractiveMotion
            ? 'transition-transform duration-700 ease-out group-hover:-translate-x-3 group-hover:translate-y-2.5'
            : ''
        }`}
      />
      <span
        className={`pointer-events-none absolute rounded-full bg-electricLime/35 ${
          isThumb
            ? '-bottom-3 left-1 h-10 w-10 blur-[12px]'
            : '-bottom-10 left-[8%] h-32 w-32 blur-[42px] sm:h-40 sm:w-40 sm:blur-[68px]'
        } ${
          showInteractiveMotion
            ? 'transition-transform duration-700 ease-out group-hover:translate-x-3 group-hover:-translate-y-2.5'
            : ''
        }`}
      />

      {/* Faint architectural grid + subtle fractal noise overlay */}
      <span className="bg-architectural-grid-dark pointer-events-none absolute inset-0" />
      <span className="bg-card-noise pointer-events-none absolute inset-0 opacity-[0.035]" />

      {/* Four thin L-shaped inset corner brackets */}
      {!isThumb && (
        <>
          <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-3 w-3 border-l border-t border-pureWhite/35 transition-colors duration-300 group-hover:border-pureWhite/75" />
          <span className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-3 w-3 border-r border-t border-pureWhite/35 transition-colors duration-300 group-hover:border-pureWhite/75" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 h-3 w-3 border-b border-l border-pureWhite/35 transition-colors duration-300 group-hover:border-pureWhite/75" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 h-3 w-3 border-b border-r border-pureWhite/35 transition-colors duration-300 group-hover:border-pureWhite/75" />
        </>
      )}

      {/* Glass Layer 1: Large frosted browser window anchored bottom-right */}
      <div
        className={`absolute ${
          isThumb
            ? '-bottom-1 -right-1 w-[76%] rounded-tl-md border border-pureWhite/25 bg-pureWhite/15 p-1.5'
            : 'glass-panel-frosted -bottom-3 -right-3 w-[78%] rounded-tl-card border border-pureWhite/25 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_40px_-14px_rgba(20,21,18,0.6)] sm:p-4'
        } ${
          showInteractiveMotion
            ? 'transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1'
            : ''
        }`}
      >
        {/* Top bar dots */}
        <div className={`flex items-center gap-1 border-b border-pureWhite/15 ${isThumb ? 'pb-1' : 'pb-2'}`}>
          <span className={`${isThumb ? 'h-1 w-1' : 'h-1.5 w-1.5'} rounded-full bg-pureWhite/35`} />
          <span className={`${isThumb ? 'h-1 w-1' : 'h-1.5 w-1.5'} rounded-full bg-pureWhite/25`} />
          <span className={`${isThumb ? 'h-1 w-1' : 'h-1.5 w-1.5'} rounded-full bg-electricLime`} />
        </div>

        {/* Pure CSS skeleton layout (zero text) */}
        <div className={isThumb ? 'mt-1.5 space-y-1' : 'mt-3 grid grid-cols-12 gap-2.5'}>
          {isThumb ? (
            <>
              <span className="block h-1 w-3/4 rounded-full bg-pureWhite/30" />
              <span className="block h-1.5 w-5 rounded-full bg-electricLime/90" />
            </>
          ) : (
            <>
              <div className="col-span-7 flex flex-col justify-between gap-2">
                <span className="h-2.5 w-5/6 rounded-full bg-pureWhite/30" />
                <span className="h-2 w-3/5 rounded-full bg-pureWhite/15" />
                <span className="mt-1 h-3.5 w-12 rounded-full bg-electricLime" />
              </div>
              <div className="col-span-5 h-12 rounded-lg border border-pureWhite/15 bg-pureWhite/10 sm:h-14" />
            </>
          )}
        </div>
      </div>

      {/* Glass Layer 2: Smaller frosted phone frame overlapping bottom-left corner of browser */}
      <div
        className={`absolute ${
          isThumb
            ? '-bottom-1 left-[12%] w-[26%] rounded-t-md border border-pureWhite/30 bg-pureWhite/15 p-1'
            : 'glass-panel-frosted -bottom-2 left-[12%] w-[25%] min-w-[70px] max-w-[92px] rounded-t-card border border-pureWhite/25 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_18px_36px_-10px_rgba(20,21,18,0.65)] sm:left-[14%] sm:p-2.5'
        } ${
          showInteractiveMotion
            ? 'transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-2'
            : ''
        }`}
      >
        <span
          className={`mx-auto block rounded-full bg-pureWhite/30 ${isThumb ? 'h-0.5 w-2.5' : 'h-1 w-6'}`}
        />
        <span
          className={`mt-1.5 block rounded border border-pureWhite/15 bg-pureWhite/10 ${
            isThumb ? 'h-3' : 'h-7 sm:h-8'
          }`}
        />
        {!isThumb && (
          <div className="mt-1.5 flex items-center justify-between gap-1">
            <span className="h-1.5 w-2/3 rounded-full bg-pureWhite/25" />
            <span className="h-2 w-2 rounded-full bg-electricLime" />
          </div>
        )}
      </div>

      {/* Frosted "Coming soon" top-left label (AA contrast over dark ink) */}
      {!isThumb && (
        <div className="glass-pill-frosted absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full border border-pureWhite/25 px-3 py-1 shadow-card sm:left-3.5 sm:top-3.5">
          <span
            className={`h-2 w-2 rounded-full bg-electricLime ${
              reducedMotion ? '' : 'animate-pulse'
            }`}
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-technical text-pureWhite">
            Coming soon
          </span>
        </div>
      )}
    </div>
  );
}
