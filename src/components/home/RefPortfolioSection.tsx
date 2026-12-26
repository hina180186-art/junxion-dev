import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, MessageCircle, ShoppingBag } from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';

interface ComingSoonSlot {
  num: string;
  title: string;
  preview: 'store' | 'booking' | 'website';
}

const PORTFOLIO_SLOTS: ComingSoonSlot[] = [
  { num: '01', title: 'Online Store & Shopify', preview: 'store' },
  { num: '02', title: 'Clinic & Local Booking', preview: 'booking' },
  { num: '03', title: 'Custom Business Website', preview: 'website' },
];

function SlotPreview({ preview }: { preview: ComingSoonSlot['preview'] }) {
  if (preview === 'store') {
    return (
      <div aria-hidden="true" className="rounded-2xl border border-white/10 bg-[#0D0E0B] p-3 text-pureWhite">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="font-display text-[10px] font-bold text-pureWhite/90">Shop Grid</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-electricLime/15 border border-electricLime/35 px-2 py-0.5 text-[9px] font-semibold text-electricLime">
            <ShoppingBag className="h-2.5 w-2.5" />
            Cart (2)
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2">
            <div className="h-10 rounded-lg bg-gradient-to-br from-zinc-700/70 to-zinc-900" />
            <p className="mt-1.5 text-[9px] font-semibold text-pureWhite/85">Classic Watch</p>
            <p className="font-mono text-[8px] text-electricLime tabular-nums">Rs. 14,500</p>
          </div>
          <div className="rounded-xl border border-electricLime/25 bg-white/[0.04] p-2">
            <div className="h-10 rounded-lg bg-gradient-to-br from-electricLime/25 to-zinc-900" />
            <p className="mt-1.5 text-[9px] font-semibold text-pureWhite/85">Leather Strap</p>
            <p className="font-mono text-[8px] text-pureWhite/60 tabular-nums">Rs. 4,200</p>
          </div>
        </div>
      </div>
    );
  }

  if (preview === 'booking') {
    return (
      <div aria-hidden="true" className="rounded-2xl border border-white/10 bg-[#0D0E0B] p-3 text-pureWhite">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
          <span className="font-display text-[10px] font-bold text-pureWhite/90">Appointments</span>
          <span className="font-mono text-[8px] text-pureWhite/55">May</span>
        </div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-mono text-[9px]">
          {['10 AM', '12 PM', '3 PM', '5:30 PM', '11 AM', '2 PM', '4 PM', '7 PM'].map((t, i) => (
            <span
              key={t}
              className={`rounded-lg border py-1.5 ${
                i === 3
                  ? 'border-electricLime bg-electricLime font-bold text-ink'
                  : 'border-white/10 bg-white/[0.04] text-pureWhite/65'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#25D366]/35 bg-[#25D366]/12 px-2.5 py-1.5 text-[9px] font-semibold text-[#6BF09A]">
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3 w-3" />
            WhatsApp confirmed
          </span>
          <Check className="h-3 w-3" />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="rounded-2xl border border-white/10 bg-[#0D0E0B] p-3 text-pureWhite">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <span className="font-display text-[10px] font-bold text-pureWhite/90">
          Studio<span className="text-electricLime">.</span>
        </span>
        <div className="flex gap-2 text-[8px] text-pureWhite/50">
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
      </div>
      <div className="mt-2.5 rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#23261F] to-[#121310] p-3">
        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-electricLime">
          Business Website
        </p>
        <p className="mt-1 font-display text-xs font-bold leading-snug text-warmCanvas">
          Clear offer built to earn trust &amp; calls.
        </p>
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-electricLime px-2.5 py-1 text-[9px] font-bold text-ink">
          Get a Quote <ArrowRight className="h-2.5 w-2.5" />
        </span>
      </div>
    </div>
  );
}

export function RefPortfolioSection() {
  const [activeSlot, setActiveSlot] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="portfolio-preview"
      aria-labelledby="portfolio-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink py-16 text-pureWhite sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
            — Portfolio
          </p>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-pureWhite/40 sm:inline">
            32°09&apos;N · 74°11&apos;E // Gujranwala
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="portfolio-heading"
            className="font-display font-bold tracking-[-0.03em] text-pureWhite"
            style={{ fontSize: 'clamp(1.95rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
          >
            Our first projects are coming.
          </h2>

          <Link
            to="/portfolio"
            className="inline-flex min-h-[42px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-pureWhite backdrop-blur-xl transition-colors hover:border-electricLime/65 hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
          >
            <span>View Full Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        {/* 3 Sleek Dark-Glass "Coming soon" Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PORTFOLIO_SLOTS.map((slot) => {
            const isOpen = activeSlot === slot.num;
            return (
              <motion.article
                key={slot.num}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] border bg-white/[0.04] p-6 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 ${
                  isOpen
                    ? '-translate-y-2 border-electricLime/70 shadow-[0_24px_54px_-16px_rgba(0,0,0,0.6),0_0_32px_rgba(215,243,106,0.22)]'
                    : 'border-white/10 hover:-translate-y-2 hover:border-electricLime/70 hover:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.6),0_0_32px_rgba(215,243,106,0.22)] focus-within:-translate-y-2 focus-within:border-electricLime/70'
                }`}
                style={reducedMotion ? { transform: 'none' } : undefined}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`Toggle highlight for ${slot.title}`}
                  onClick={() => setActiveSlot((prev) => (prev === slot.num ? null : slot.num))}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electricLime"
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-electricLime/20 blur-3xl transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />

                <div className="pointer-events-none relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-pureWhite/60 tabular-nums transition-colors group-hover:text-electricLime">
                    {slot.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/40 bg-electricLime/12 px-3 py-1 font-mono text-[11px] font-semibold text-electricLime">
                    <span>Coming soon</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
                  </span>
                </div>

                <div className="pointer-events-none relative z-10 my-6">
                  <SlotPreview preview={slot.preview} />
                </div>

                <div className="relative z-20 space-y-4">
                  <h3 className="pointer-events-none font-display text-xl font-bold tracking-tight text-pureWhite">
                    {slot.title}
                  </h3>

                  <Link
                    to="/contact"
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                      isOpen
                        ? 'border-electricLime bg-electricLime text-ink'
                        : 'border-electricLime/45 bg-white/[0.04] text-electricLime group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink hover:border-electricLime hover:bg-electricLime hover:text-ink'
                    }`}
                  >
                    <span>Scope a similar build</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
