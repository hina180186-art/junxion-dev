import { type CSSProperties, type MouseEvent as ReactMouseEvent, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useDesktopFinePointer, useReducedMotion } from '../MotionPrimitives';
import type { Project } from '../../data/work';
import { ProjectVisualSurface } from './ProjectVisualSurface';

export type ProjectCardVariant = 'featured' | 'standard' | 'compact';

export interface ProjectCardProps {
  project: Project;
  index: number;
  variant?: ProjectCardVariant;
  surface?: 'pureWhite' | 'warmCanvas';
  headingAs?: 'h2' | 'h3';
  className?: string;
}

export function ProjectCard({
  project,
  index,
  variant = 'standard',
  surface = 'pureWhite',
  headingAs = 'h3',
  className = '',
}: ProjectCardProps) {
  const Heading = headingAs;
  const finePointer = useDesktopFinePointer();
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: 50, y: 50 });

  const paddedNum = String(index + 1).padStart(2, '0');
  const isClickable = project.status === 'live' && Boolean(project.href);

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (!finePointer || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetRef.current.x = e.clientX - rect.left;
    targetRef.current.y = e.clientY - rect.top;

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        if (!cardRef.current) return;
        cardRef.current.style.setProperty('--card-spot-x', `${targetRef.current.x.toFixed(1)}px`);
        cardRef.current.style.setProperty('--card-spot-y', `${targetRef.current.y.toFixed(1)}px`);
      });
    }
  };

  const spotlightStyle =
    finePointer && !reducedMotion
      ? ({
          backgroundImage:
            'radial-gradient(280px circle at var(--card-spot-x, 50%) var(--card-spot-y, 50%), rgba(215, 243, 106, 0.14), transparent 72%)',
        } as CSSProperties)
      : undefined;

  const surfaceClass = surface === 'warmCanvas' ? 'bg-warmCanvas' : 'bg-pureWhite';
  const mediaInsetPad = variant === 'compact' ? 'p-3 pb-0 sm:p-3.5 sm:pb-0' : 'p-3.5 pb-0 sm:p-4 sm:pb-0';
  const bodyPad =
    variant === 'featured'
      ? 'p-5 sm:p-6'
      : variant === 'standard'
      ? 'p-5 sm:p-6'
      : 'p-4 sm:p-5';

  const cardInner = (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative flex h-full flex-col overflow-hidden rounded-card-lg border border-borderNeutral ${surfaceClass} shadow-card transition-all duration-300 ${
        reducedMotion
          ? ''
          : 'hover:-translate-y-[3px] focus-within:-translate-y-[3px]'
      } hover:border-ink/40 hover:shadow-card-hover focus-within:border-ink/40 focus-within:shadow-card-hover ${className}`}
    >
      {/* Subtle Desktop Fine-Pointer Spotlight */}
      {finePointer && !reducedMotion && (
        <span
          aria-hidden="true"
          style={spotlightStyle}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        />
      )}

      {/* Subtle Lime Border Tint on Hover / Focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-card-lg border border-electricLime/0 transition-colors duration-300 group-hover:border-electricLime/70 group-focus-within:border-electricLime/70"
      />

      {/* Framed 16:10 Glass / Live Preview Area (never taller than 16:10) */}
      <div className={mediaInsetPad}>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-card">
          <ProjectVisualSurface
            project={project}
            mode="card"
            reducedMotion={reducedMotion}
            animateHover={finePointer}
          />
        </div>
      </div>

      {/* Card Body */}
      <div className={`relative z-10 flex items-end justify-between gap-4 ${bodyPad}`}>
        <div className="min-w-0">
          <p className="font-mono text-xs font-medium uppercase tracking-technical text-softGraphite">
            {project.label} - {paddedNum}
          </p>

          <Heading
            className={`mt-1.5 font-display font-bold tracking-editorial text-ink ${
              variant === 'featured' ? 'text-2xl sm:text-[26px]' : 'text-lg sm:text-xl'
            }`}
          >
            {project.title}
          </Heading>

          <p className="mt-1 text-sm leading-relaxed text-softGraphite">
            {project.status === 'coming-soon' ? 'Case study coming soon.' : project.summary}
          </p>
        </div>

        {isClickable && (
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-borderNeutral bg-warmCanvas text-ink transition-colors group-hover:border-ink group-hover:bg-electricLime"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </article>
  );

  if (isClickable && project.href) {
    return (
      <Link
        to={project.href}
        className="block h-full rounded-card-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
      >
        {cardInner}
      </Link>
    );
  }

  return cardInner;
}
