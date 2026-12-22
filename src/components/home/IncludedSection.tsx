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
  featured?: boolean;
  showFigure?: boolean;
}

const INCLUDED_TILES: IncludedTile[] = [
  {
    title: 'Responsive custom build',
    description:
      'Engineered and checked across mobile, tablet, and desktop viewports before launch day.',
    icon: Smartphone,
    featured: true,
    showFigure: true,
  },
  {
    title: 'Source, domain & account handover',
    description:
      'Structured repository, build configuration, domain setup, and handover notes delivered in your name.',
    icon: FolderCode,
    featured: true,
  },
  {
    title: 'Search-ready foundations',
    description: 'Semantic HTML, metadata, structured data, and XML sitemap setup ready to index.',
    icon: Search,
  },
  {
    title: 'Enquiry & WhatsApp routing',
    description: 'Validated contact forms and click-to-chat WhatsApp flows wired cleanly.',
    icon: MessageCircle,
  },
  {
    title: 'Staging checkpoints',
    description: 'Live preview links shared at agreed stages so feedback happens early.',
    icon: Eye,
  },
  {
    title: 'Production deployment',
    description: 'Clean DNS, SSL, and production hosting setup verified before handover.',
    icon: Globe,
  },
];

export function IncludedSection() {
  return (
    <section
      aria-labelledby="included-heading"
      className="relative overflow-x-clip rounded-t-[28px] md:rounded-t-[32px] border-t border-borderNeutral bg-pureWhite py-16 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-12">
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

        {/* Unequal 6-tile Bento Grid (2 featured + 4 companion) */}
        <BentoGrid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED_TILES.map(({ title, description, icon: Icon, featured, showFigure }, idx) => (
            <BentoTile
              key={title}
              index={idx}
              surface="paper"
              className={`flex flex-col justify-between ${
                featured ? 'sm:col-span-2 lg:col-span-2' : 'lg:col-span-1'
              }`}
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-ink text-electricLime">
                    <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink">
                    {title}
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-ink/75">
                  {description}
                </p>
              </div>

              {showFigure && (
                <div className="mt-5 rounded-[18px] border border-ink bg-ink p-3">
                  <HairlineFigure
                    kind="included"
                    compact
                    borderless
                    ariaLabel="Layered checklist stack schematic"
                  />
                </div>
              )}
            </BentoTile>
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
