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
    description: 'Tested across mobile, tablet, and desktop viewports before launch.',
    icon: Smartphone,
  },
  {
    title: 'Search-ready foundations',
    description: 'Semantic HTML, metadata, and structured sitemap setup ready to index.',
    icon: Search,
  },
  {
    title: 'Domain & hosting setup',
    description: 'Production deployment connected cleanly to your domain and DNS.',
    icon: Globe,
  },
  {
    title: 'Enquiry & WhatsApp routing',
    description: 'Validated contact forms and click-to-chat flows connected cleanly.',
    icon: MessageCircle,
  },
  {
    title: 'Source & asset package',
    description: 'Structured repository, build configuration, and handover notes delivered.',
    icon: FolderCode,
  },
  {
    title: 'Staging checkpoints',
    description: 'Live preview links shared at agreed stages before going live.',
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
              className="group flex flex-col rounded-card border border-borderNeutral bg-warmCanvas p-6 transition-colors duration-200 hover:border-ink/35"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-ink text-electricLime">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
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
