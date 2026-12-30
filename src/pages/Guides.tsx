import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Clock, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroLineRise, SpotlightCard } from '../components/MotionPrimitives';
import { GUIDE_AUTHOR, GUIDES } from '../data/guides';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

const GUIDES_SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'JUNXION Guides — Websites, Shopify, Local SEO & AI UGC Ads',
    url: 'https://junxion.dev/guides',
    description:
      'Plain-English practical guides for business owners in Pakistan and worldwide covering website costs, platform comparisons, Google Maps SEO, Shopify COD, and video ads.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://junxion.dev/guides' },
    ],
  },
];

export function Guides() {
  const waHref =
    getWhatsappUrl('Hi JUNXION, I read your guides and have a quick question about my project.') ??
    SITE_CONFIG.whatsappDirectUrl;

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Guides: Website Costs, SEO, Shopify COD & Video Ads in Pakistan | JUNXION"
        description="Practical, honest guides for business owners in Gujranwala, Punjab & worldwide — covering website pricing, WordPress vs Shopify vs Custom Code, Google Maps SEO, COD, and AI UGC ads."
        canonicalPath="/guides"
        jsonLd={GUIDES_SCHEMA}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink pb-12 pt-24 sm:pb-16 sm:pt-28">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              <BookOpen className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/85">
                JUNXION Guides · Answer-First Library
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.35rem,5vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.035em] text-pureWhite">
              <HeroLineRise delay={0.03}>Plain-English guides</HeroLineRise>
              <HeroLineRise delay={0.1}>
                for{' '}
                <span className="font-serif font-normal italic text-electricLime">
                  smarter decisions.
                </span>
              </HeroLineRise>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pureWhite/72 sm:text-base">
              Honest breakdowns written by {GUIDE_AUTHOR.name} ({GUIDE_AUTHOR.role}) covering
              website pricing in Pakistan, choosing the right platform, Google Maps rankings, COD
              checkouts, and short-form video ads — zero fluff or sales hype.
            </p>
          </div>
        </div>
      </section>

      {/* ARTICLE GRID */}
      <section className="border-t border-white/[0.08] bg-warmCanvas py-14 text-ink sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {GUIDES.map((guide, idx) => (
              <SpotlightCard
                key={guide.slug}
                delay={idx * 0.04}
                className={`group rounded-[24px] border border-white/10 bg-ink text-pureWhite hover:border-electricLime/65 ${
                  idx === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <Link
                  to={`/guides/${guide.slug}`}
                  className="flex h-full flex-col justify-between p-6 sm:p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-electricLime/40 bg-electricLime/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-electricLime">
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-pureWhite/55">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {guide.readTime}
                      </span>
                      <span className="font-mono text-[11px] text-pureWhite/45">
                        Updated Dec 2026
                      </span>
                    </div>

                    <h2
                      className={`mt-4 font-display font-bold leading-snug tracking-tight text-pureWhite group-hover:text-electricLime ${
                        idx === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {guide.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-pureWhite/72">
                      {guide.tldr}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-xs text-pureWhite/55">
                      By {GUIDE_AUTHOR.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electricLime">
                      <span>Read full guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>

          {/* COMPACT CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-ink/15 bg-electricLime p-6 text-ink sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <h2 className="font-display text-xl font-bold sm:text-2xl">
                Still deciding which option fits your business?
              </h2>
              <p className="mt-1.5 text-sm text-ink/80">
                Message us with what you sell — we give straight advice and a fixed written quote
                within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite hover:bg-softGraphite"
              >
                <MessageCircle className="h-4 w-4 text-electricLime" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-ink/25 bg-pureWhite px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
