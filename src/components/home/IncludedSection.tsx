import {
  Eye,
  FolderCode,
  Globe,
  MessageCircle,
  Search,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { BentoGrid, BentoTile } from '../../lib/motion';
import { HairlineFigure } from '../ui/HairlineFigure';

interface IncludedTile {
  title: string;
  description: string;
  icon: LucideIcon;
  chips?: string[];
}

const INCLUDED_TILES: IncludedTile[] = [
  {
    title: 'Responsive custom build',
    description:
      'Engineered and verified across mobile, tablet, and desktop viewports before launch day.',
    icon: Smartphone,
    chips: ['360px+', 'Desktop'],
  },
  {
    title: 'Source, domain & account handover',
    description:
      'Everything registered and handed over cleanly to your business with documentation.',
    icon: FolderCode,
    chips: ['Git repo', 'Domain DNS', 'Hosting', 'Design source'],
  },
  {
    title: 'Search-ready foundations',
    description: 'Semantic HTML, metadata, structured data, and XML sitemap setup ready to index.',
    icon: Search,
    chips: ['JSON-LD', 'Sitemap'],
  },
  {
    title: 'Enquiry & WhatsApp routing',
    description: 'Validated contact forms and click-to-chat WhatsApp flows wired cleanly.',
    icon: MessageCircle,
    chips: ['Validated', 'Direct'],
  },
  {
    title: 'Staging checkpoints',
    description: 'Live preview links shared at agreed stages so feedback happens early.',
    icon: Eye,
    chips: ['Preview links'],
  },
  {
    title: 'Production deployment',
    description: 'Clean DNS, SSL, and production hosting setup verified before handover.',
    icon: Globe,
    chips: ['SSL', 'Live QA'],
  },
];

export function IncludedSection() {
  return (
    <section
      aria-labelledby="included-heading"
      className="relative overflow-x-clip rounded-t-[28px] md:rounded-t-[32px] border-t border-borderNeutral bg-pureWhite py-16 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-12">
          <div className="lg:col-span-8 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — Included
            </p>
            <h2 id="included-heading" className="font-section-h2 mt-3 font-bold text-ink">
              Included in every project.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/75">
              What ships cleanly, whatever the size of the build.
            </p>
          </div>

          <div className="lg:col-span-4 max-w-[280px] lg:ml-auto w-full">
            <div className="rounded-[20px] border border-ink bg-ink p-2.5">
              <HairlineFigure
                kind="included"
                compact
                borderless
                ariaLabel="Layered checklist stack schematic"
              />
            </div>
          </div>
        </div>

        {/* Balanced, zero-void 3x2 architectural grid */}
        <BentoGrid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {INCLUDED_TILES.map(({ title, description, icon: Icon, chips }, idx) => (
            <BentoTile
              key={title}
              index={idx}
              surface="paper"
              className="flex h-full flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-ink text-electricLime">
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {title}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink/75">
                  {description}
                </p>
              </div>

              {chips && (
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-borderNeutral">
                  {chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-warmCanvas border border-borderNeutral px-2.5 py-0.5 font-mono text-xs text-ink/75"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </BentoTile>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
