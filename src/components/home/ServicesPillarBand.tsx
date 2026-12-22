import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Check } from 'lucide-react';
import { HairlineFigure } from '../ui/HairlineFigure';
import { BentoGrid, BentoTile, LinkArrow, ParallaxLayer } from '../../lib/motion';
import { SERVICE_TAXONOMY } from '../../config/site';

interface PillarSpec {
  id: 'build' | 'brand' | 'grow';
  tag: string;
  title: string;
  summary: string;
  href: string;
  subServices: readonly string[];
}

const SERVICE_PILLARS: PillarSpec[] = [
  {
    id: 'build',
    tag: 'BUILD',
    title: 'Websites, Stores & Apps',
    summary: 'Custom-coded digital products built for conversion, speed, and reliability.',
    href: '/services#build',
    subServices: SERVICE_TAXONOMY.build,
  },
  {
    id: 'brand',
    tag: 'BRAND',
    title: 'Identity & Visual Systems',
    summary: 'Logo systems, posters, and social creatives delivered ready to publish.',
    href: '/services#brand',
    subServices: SERVICE_TAXONOMY.brand,
  },
  {
    id: 'grow',
    tag: 'GROW',
    title: 'SEO & Ad Creatives',
    summary:
      'Search-ready technical foundations, ad creatives for Meta & Google, and AI product visuals.',
    href: '/services#grow',
    subServices: SERVICE_TAXONOMY.grow,
  },
];

const INDUSTRY_LINKS = [
  { label: 'Clinics', slug: 'clinics' },
  { label: 'Gyms', slug: 'gyms' },
  { label: 'Restaurants', slug: 'restaurants' },
  { label: 'Shops', slug: 'shops' },
  { label: 'Real Estate', slug: 'real-estate' },
  { label: 'Startups', slug: 'startups' },
] as const;

function PillarCard({ pillar, index }: { pillar: PillarSpec; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <BentoTile index={index} surface="ink" className="h-full flex flex-col justify-between p-0 overflow-hidden">
      <Link
        to={pillar.href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group flex h-full flex-col justify-between p-6 md:p-7 rounded-[24px] md:rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
      >
        <div>
          <HairlineFigure
            kind={pillar.id}
            compact
            borderless
            externalActive={hovered ? (pillar.id === 'grow' ? 3 : 2) : 0}
            ariaLabel={`${pillar.tag} isometric architectural schematic`}
          />

          <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-technical text-electricLime">
            — {pillar.tag}
          </p>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-pureWhite">
            {pillar.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-warmCanvas/80">
            {pillar.summary}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-warmCanvas/15 pt-5">
            {pillar.subServices.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm sm:text-[15px] font-medium text-pureWhite"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-electricLime text-ink">
                  {item.includes('WhatsApp') ? (
                    <Bot className="h-2.5 w-2.5" strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <Check className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden="true" />
                  )}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-warmCanvas/15 pt-4">
          <LinkArrow tone="dark">Explore {pillar.tag}</LinkArrow>
        </div>
      </Link>
    </BentoTile>
  );
}

export function ServicesPillarBand() {
  return (
    <div className="bg-pureWhite">
      <section
        id="services"
        aria-labelledby="services-band-heading"
        className="relative overflow-x-clip rounded-t-[28px] md:rounded-t-[32px] bg-ink py-16 text-warmCanvas md:py-24 scroll-mt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 h-[320px] w-[520px] rounded-full bg-electricLime/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-warmCanvas/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                — Services
              </p>
              <h2
                id="services-band-heading"
                className="font-section-h2 mt-3 font-bold text-pureWhite"
              >
                Everything needed to launch cleanly and grow.
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <span>View Full Services</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </div>

          <ParallaxLayer offsetPx={10} className="mt-10 md:mt-12">
            <BentoGrid className="grid-cols-1 lg:grid-cols-3">
              {SERVICE_PILLARS.map((pillar, idx) => (
                <PillarCard key={pillar.id} pillar={pillar} index={idx} />
              ))}
            </BentoGrid>
          </ParallaxLayer>

          {/* Interactive Built-for Industry Deep Links */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-warmCanvas/15 pt-6">
            <span className="mr-1 text-sm font-medium text-warmCanvas/80">Built for</span>
            {INDUSTRY_LINKS.map((industry) => (
              <Link
                key={industry.slug}
                to={`/services?industry=${industry.slug}#typical-scope`}
                className="inline-flex min-h-[40px] items-center rounded-full border border-warmCanvas/25 bg-softGraphite px-4 py-1.5 text-sm font-medium text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                {industry.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
