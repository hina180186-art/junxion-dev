import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../MotionPrimitives';
import { ProjectCard } from '../work/ProjectCard';
import { getLiveProjects, isWorkVisible } from '../../data/work';

/**
 * Renders up to 3 LIVE published projects on the Homepage only when Work is enabled
 * (`HIDE_WORK_UNTIL_FIRST_PROJECT = false` or `publishedCount > 0`).
 * Never displays coming-soon filler cards on the Homepage.
 */
export function SelectedWorkSection() {
  const liveProjects = getLiveProjects(3);

  if (!isWorkVisible || liveProjects.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="relative overflow-x-clip border-b border-borderNeutral bg-warmCanvas py-14 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                Selected work
              </span>
            </div>
            <h2
              id="selected-work-heading"
              className="font-section-h2 mt-3 font-bold text-ink"
            >
              Selected builds and{' '}
              <span className="font-serif font-normal italic">shipped systems.</span>
            </h2>
          </Reveal>

          <Link
            to="/work"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-ink underline decoration-borderNeutral underline-offset-4 transition-colors hover:decoration-ink sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span>View all work</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {liveProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {liveProjects.map((project, idx) => (
              <ProjectCard
                key={`${project.slug ?? project.title}-${idx}`}
                project={project}
                index={idx}
                variant="standard"
                surface="pureWhite"
                headingAs="h3"
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-card border border-borderNeutral bg-pureWhite px-6 py-5 text-sm text-softGraphite sm:text-base">
            Client case studies will appear here as builds launch.
          </p>
        )}
      </div>
    </section>
  );
}
