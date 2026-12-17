import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

export function NotFound() {
  return (
    <div className="bg-architectural-grid flex min-h-[65vh] items-center bg-warmCanvas px-5 py-20 text-ink sm:px-8">
      <SeoHead
        title="Page Not Found — JUNXION Digital Studio | Websites & Systems"
        description={DEFAULT_SEO_DESCRIPTION}
        noIndex
      />
      <div className="mx-auto max-w-2xl text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-technical text-ink">
          <span
            className="h-2 w-2 rounded-full border border-ink bg-electricLime"
            aria-hidden="true"
          />
          <span>404 · Page Not Found</span>
        </span>
        <h1 className="font-display-hero mb-4 text-ink">
          Page not{' '}
          <span className="font-serif font-normal italic underline decoration-electricLime decoration-4 underline-offset-4">
            found.
          </span>
        </h1>
        <p className="font-body-fluid mb-8 text-softGraphite">
          The page you looked for doesn’t exist or has moved. Head back to the homepage or start a
          conversation directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-ink bg-electricLime px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span>Return Home</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
