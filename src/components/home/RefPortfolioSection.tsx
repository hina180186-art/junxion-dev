import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { SpotlightCard } from '../MotionPrimitives';

const FEATURED_CONCEPTS = [
  {
    id: 'sola-dental',
    title: 'Sola Dental Clinic',
    tag: 'Local Booking · Concept Showcase',
    summary: 'Calm clinic website concept with 2-tap slot picking and instant WhatsApp booking.',
    type: 'sola' as const,
  },
  {
    id: 'koro-watches',
    title: 'Kōro Watches',
    tag: 'Shopify Store · Concept Showcase',
    summary: 'Fast mobile storefront concept built for high-margin product drops and COD orders.',
    type: 'koro' as const,
  },
  {
    id: 'ember-oak',
    title: 'Ember & Oak Roastery',
    tag: 'Brand Website · Concept Showcase',
    summary: 'Editorial café website with digital roast menu, Maps integration, and pickup flow.',
    type: 'ember' as const,
  },
];

function ConceptMiniVisual({ type }: { type: 'sola' | 'koro' | 'ember' }) {
  if (type === 'sola') {
    return (
      <div className="rounded-2xl border border-ink/10 bg-[#DCEBE6] p-4 text-ink">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-ink/65">
          <span>Sola Dental</span>
          <span>Book Slot</span>
        </div>
        <p className="mt-2 font-display text-lg font-bold leading-tight">
          Modern care. Gentle smiles.
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-[10px] font-semibold text-pureWhite">
            Tue · 4:30 PM
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-ink/75">
            <MessageCircle className="h-3 w-3" /> WhatsApp <Check className="h-3 w-3" />
          </span>
        </div>
      </div>
    );
  }

  if (type === 'koro') {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#171915] p-4 text-pureWhite">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-electricLime/85">
          <span>Kōro Watches</span>
          <span className="inline-flex items-center gap-1">
            <ShoppingBag className="h-3 w-3" /> Express Bag
          </span>
        </div>
        <p className="mt-2 font-display text-lg font-bold leading-tight">
          Obsidian Series 04
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-xs text-pureWhite/75">COD · Fast Dispatch</span>
          <span className="rounded-full bg-electricLime px-3 py-1 text-[10px] font-bold text-ink">
            Add to Bag
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#231D17] p-4 text-warmCanvas">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-warmCanvas/65">
        <span>Ember &amp; Oak</span>
        <span>Pickup Menu</span>
      </div>
      <p className="mt-2 font-display text-lg font-bold leading-tight">
        Small-batch roasts, ready warm.
      </p>
      <div className="mt-3 flex items-center justify-between">
        <span className="rounded-full border border-warmCanvas/25 px-2.5 py-0.5 text-[10px]">
          Seasonal Beans
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-electricLime">
          View Menu <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

export function RefPortfolioSection() {
  return (
    <section
      id="portfolio-preview"
      aria-labelledby="portfolio-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink py-14 text-pureWhite sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
              — Concept Showcase
            </p>
            <h2
              id="portfolio-heading"
              className="mt-2 font-display font-bold tracking-[-0.03em] text-pureWhite"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)', lineHeight: 1.08 }}
            >
              See how we design for real buyers.
            </h2>
          </div>

          <Link
            to="/portfolio"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
          >
            <span>Explore all 5 concepts</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURED_CONCEPTS.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              delay={idx * 0.06}
              className="group rounded-[22px] border border-white/10 bg-white/[0.035] hover:border-electricLime/65"
            >
              <Link
                to="/portfolio"
                className="flex h-full flex-col justify-between p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <div>
                  <span className="inline-block rounded-full border border-electricLime/35 bg-electricLime/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-electricLime">
                    {item.tag}
                  </span>
                  <div className="mt-4">
                    <ConceptMiniVisual type={item.type} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-pureWhite group-hover:text-electricLime">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-pureWhite/68">
                    {item.summary}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-electricLime">
                  <span>View concept breakdown</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
