import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function PhaseTwoPlaceholder({
  routeLabel,
  title,
  description,
}: {
  routeLabel: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-[#FAF8F3] min-h-[65vh] flex items-center py-20 px-5 sm:px-8 bg-architectural-grid">
      <SeoHead title={`${title} — JUNXION DIGITAL STUDIO`} description={description} />

      <div className="max-w-3xl mx-auto w-full rounded-3xl bg-white border border-[#E6E0D4] p-8 sm:p-12 shadow-[0_20px_50px_-15px_rgba(22,21,19,0.08)]">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#B54D28] font-medium mb-5">
          {routeLabel} · COMING IN PHASE 2
        </span>

        <h1 className="font-sans text-3xl sm:text-5xl font-bold text-[#161513] mb-4">{title}</h1>
        <p className="font-body-fluid text-[#66615A] mb-8">{description}</p>

        <div className="flex flex-wrap gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-[#FAF8F3] hover:bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513] text-base font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            <span>Back to Homepage</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyPlaceholder() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <PhaseTwoPlaceholder
      routeLabel={`WORK / ${slug ? slug.toUpperCase() : 'CASE STUDY'}`}
      title="Case Study Breakdown"
      description="Detailed concept architecture and interactive desktop/mobile walkthrough coming in Phase 2."
    />
  );
}

export function NotFound() {
  return (
    <div className="bg-[#FAF8F3] min-h-[65vh] flex items-center py-20 px-5 sm:px-8 bg-architectural-grid">
      <SeoHead
        title="Page Not Found — JUNXION DIGITAL STUDIO"
        description="The requested page could not be found."
      />
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block font-mono text-xs uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#B54D28] font-medium mb-5">
          404 // PAGE NOT FOUND
        </span>
        <h1 className="font-display-hero text-[#161513] mb-4">
          Route not{' '}
          <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
            found.
          </span>
        </h1>
        <p className="font-body-fluid text-[#66615A] mb-8">
          The page you looked for doesn&apos;t exist or has moved cleanly onto our main architecture.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors"
          >
            <span>Return Home →</span>
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-white hover:bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513] text-base font-semibold transition-colors"
          >
            <span>View Work</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
