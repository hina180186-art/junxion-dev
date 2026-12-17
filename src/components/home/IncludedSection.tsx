import {
  Eye,
  FolderCode,
  Globe,
  MessageCircle,
  Search,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';

interface IncludedItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const INCLUDED_ITEMS: IncludedItem[] = [
  {
    title: 'Responsive build',
    description: 'Verified on mobile, tablet, and desktop viewports before launch.',
    icon: Smartphone,
  },
  {
    title: 'Search-ready foundations',
    description: 'Clean HTML structure and metadata prepared for search engines.',
    icon: Search,
  },
  {
    title: 'Domain & hosting setup',
    description: 'Deployment coordinated cleanly with your domain and hosting accounts.',
    icon: Globe,
  },
  {
    title: 'WhatsApp & enquiry flows',
    description: 'Direct WhatsApp routing and lead capture connected where needed.',
    icon: MessageCircle,
  },
  {
    title: 'Full source handover',
    description: 'Clean production code, project files, and onboarding notes delivered.',
    icon: FolderCode,
  },
  {
    title: 'Checkpoint previews',
    description: 'Live progress shared at agreed milestones so you review early.',
    icon: Eye,
  },
];

export function IncludedSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="included-heading"
      className="bg-architectural-grid relative overflow-x-clip border-y border-borderNeutral bg-pureWhite py-14 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
              Included
            </span>
          </div>

          <h2
            id="included-heading"
            className="font-section-h2 mt-3 font-bold text-ink"
          >
            Included in every project
          </h2>

          <p className="mt-3 text-[15px] leading-relaxed text-softGraphite sm:text-base">
            What you get, whatever the size of the build.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {INCLUDED_ITEMS.map(({ title, description, icon: Icon }, idx) => (
            <motion.article
              key={title}
              initial={reducedMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : idx * 0.04,
                ease: JUNXION_EASE,
              }}
              className="group flex flex-col rounded-card bg-warmCanvas p-5 transition-colors hover:bg-warmCanvas/85 sm:p-6"
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-ink text-electricLime transition-transform duration-200 ${
                    reducedMotion ? '' : 'group-hover:scale-105'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold tracking-editorial text-ink sm:text-lg">
                  {title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-softGraphite sm:text-[15px]">
                {description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
