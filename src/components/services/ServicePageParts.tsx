import { type ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Minus,
  Plus,
  type LucideIcon,
} from 'lucide-react';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';
import { getWhatsappUrl, SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export const COORDINATES_LABEL = "32°09'N · 74°11'E // GUJRANWALA";

export interface ServiceSubNiche {
  num: string;
  badge: string;
  title: string;
  description: string;
  visual?: ReactNode;
}

export interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ServiceStep {
  num: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  q: string;
  a: string;
}

export function ServiceCrosshairs() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 font-mono text-xs text-white/25 sm:left-6 sm:top-6"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 font-mono text-xs text-white/25 sm:right-6 sm:top-6"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 font-mono text-xs text-white/25 sm:bottom-6 sm:left-6"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 font-mono text-xs text-white/25 sm:bottom-6 sm:right-6"
      >
        +
      </span>
    </>
  );
}

export function ServiceHeroShell({
  eyebrow,
  titleLine1,
  titleItalic,
  titleLine3,
  description,
  primaryCtaLabel,
  whatsappMessage,
  rightVisual,
  bottomStage,
  metrics,
}: {
  eyebrow: string;
  titleLine1: string;
  titleItalic: string;
  titleLine3?: string;
  description: string;
  primaryCtaLabel: string;
  whatsappMessage: string;
  rightVisual?: ReactNode;
  bottomStage?: ReactNode;
  metrics?: Array<{ value: string; label: string }>;
}) {
  const reducedMotion = useReducedMotion();
  const whatsappHref = getWhatsappUrl(whatsappMessage) ?? '/contact';

  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-8 text-pureWhite sm:pb-20 sm:pt-12 lg:pb-24">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[12%] h-[440px] w-[440px] rounded-full bg-electricLime/[0.13] blur-[125px]"
      />
      <ServiceCrosshairs />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top breadcrumb + coordinates */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/65 transition-colors hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Services</span>
          </Link>
          <span className="hidden font-mono text-[11px] tracking-[0.16em] text-pureWhite/40 sm:inline">
            {COORDINATES_LABEL}
          </span>
        </div>

        <div
          className={
            rightVisual
              ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12'
              : 'max-w-4xl'
          }
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: JUNXION_EASE }}
            className={rightVisual ? 'lg:col-span-6' : ''}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-xl">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.9)]"
              />
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-pureWhite/90">
                {eyebrow}
              </span>
            </div>

            <h1
              className="mt-5 font-display font-bold tracking-[-0.038em] text-pureWhite"
              style={{ fontSize: 'clamp(2.35rem, 5.2vw, 4.45rem)', lineHeight: 1.02 }}
            >
              {titleLine1}{' '}
              <span className="font-serif font-normal italic tracking-[-0.015em] text-electricLime">
                {titleItalic}
              </span>
              {titleLine3 ? (
                <>
                  {' '}
                  <br className="hidden sm:block" />
                  {titleLine3}
                </>
              ) : null}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-pureWhite/74 sm:text-lg">
              {description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_start_project', { location: 'service_hero' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-bold text-ink shadow-[0_0_28px_rgba(215,243,106,0.28)] transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'service_hero' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-pureWhite backdrop-blur-xl transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            {metrics && metrics.length > 0 && (
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/12 pt-6 sm:max-w-md">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-pureWhite/55">{m.label}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {rightVisual && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.08, ease: JUNXION_EASE }}
              className="lg:col-span-6"
            >
              {rightVisual}
            </motion.div>
          )}
        </div>

        {bottomStage && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.12, ease: JUNXION_EASE }}
            className="mt-12"
          >
            {bottomStage}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export function ServiceSubNichesSection({
  eyebrow = 'Sub-Niches',
  heading,
  subtext,
  items,
}: {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  items: ServiceSubNiche[];
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-ink py-16 text-pureWhite sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
              — {eyebrow}
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-pureWhite"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1.08 }}
            >
              {heading}
            </h2>
          </div>
          {subtext && (
            <p className="max-w-sm text-sm leading-relaxed text-pureWhite/62">{subtext}</p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, idx) => (
            <motion.article
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: JUNXION_EASE }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 bg-white/[0.035] p-6 backdrop-blur-xl transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-electricLime/55 hover:shadow-[0_0_38px_-10px_rgba(215,243,106,0.24)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-pureWhite/50">{item.num}</span>
                  <span className="rounded-full border border-electricLime/35 bg-electricLime/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-electricLime">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-pureWhite sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pureWhite/68">
                  {item.description}
                </p>
              </div>
              {item.visual && <div className="mt-5">{item.visual}</div>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceFeaturesCreamSection({
  eyebrow = 'Why choose us',
  heading,
  subtext,
  features,
  columns = 4,
}: {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  features: ServiceFeature[];
  columns?: 2 | 4;
}) {
  return (
    <section className="relative bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/55">
              — {eyebrow}
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1.08 }}
            >
              {heading}
            </h2>
          </div>
          {subtext && <p className="max-w-sm text-sm leading-relaxed text-ink/68">{subtext}</p>}
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-4 sm:gap-5 ${
            columns === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {features.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.055, ease: JUNXION_EASE }}
              className="rounded-[24px] border border-ink/12 bg-pureWhite p-6 shadow-[0_14px_32px_-24px_rgba(20,21,18,0.22)] transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_20px_40px_-24px_rgba(20,21,18,0.3)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-electricLime">
                <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceTimelineSection({
  eyebrow = 'Process',
  heading,
  subtext,
  steps,
}: {
  eyebrow?: string;
  heading: string;
  subtext?: string;
  steps: ServiceStep[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-pureWhite sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
              — {eyebrow}
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-[-0.03em] text-pureWhite"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)', lineHeight: 1.08 }}
            >
              {heading}
            </h2>
          </div>
          {subtext && (
            <p className="max-w-sm text-sm leading-relaxed text-pureWhite/62">{subtext}</p>
          )}
        </div>

        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-5 hidden h-[1px] bg-gradient-to-r from-electricLime/70 via-white/20 to-electricLime/40 lg:block"
          />
          <ol
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              steps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
            }`}
          >
            {steps.map((step, idx) => (
              <motion.li
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: JUNXION_EASE }}
                className="relative rounded-2xl border border-white/12 bg-white/[0.035] p-5 backdrop-blur-xl transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-electricLime/50"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-electricLime/50 bg-ink font-mono text-xs font-bold text-electricLime">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-pureWhite">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-pureWhite/66 sm:text-[13px]">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function ServiceFaqSection({
  heading = 'Common questions',
  subtext = 'Straight answers about pricing, timelines, and ownership.',
  items,
}: {
  heading?: string;
  subtext?: string;
  items: ServiceFaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="relative bg-warmCanvas py-16 text-ink sm:py-20">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/55">— FAQ</p>
          <h2
            className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', lineHeight: 1.08 }}
          >
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/68">{subtext}</p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border bg-pureWhite transition-colors ${
                  isOpen ? 'border-ink/40 shadow-sm' : 'border-ink/12 hover:border-ink/25'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-sm font-bold text-ink sm:text-base">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      isOpen ? 'bg-ink text-electricLime' : 'bg-warmCanvas text-ink'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: JUNXION_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-sm leading-relaxed text-ink/72">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceLimeCtaBand({
  heading,
  italicWord,
  subtext,
  primaryLabel = 'Get Free Written Quote',
  whatsappMessage,
}: {
  heading: string;
  italicWord?: string;
  subtext: string;
  primaryLabel?: string;
  whatsappMessage: string;
}) {
  const whatsappHref = getWhatsappUrl(whatsappMessage) ?? '/contact';

  return (
    <section className="relative bg-warmCanvas pb-16 pt-2 text-ink sm:pb-24">
      <div
        aria-hidden="true"
        className="bg-architectural-grid-light pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[30px] bg-electricLime p-6 text-ink shadow-[0_32px_76px_-26px_rgba(20,21,18,0.28),inset_0_1px_0_rgba(255,255,255,0.55)] sm:rounded-[38px] sm:p-10 lg:p-14"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(20,21,18,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,21,18,0.06) 1px, transparent 1px), radial-gradient(circle at 12% 18%, rgba(255,255,255,0.38), transparent 52%)',
            backgroundSize: '56px 56px, 56px 56px, 100% 100%',
          }}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-ink/[0.09] px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
                Start your project · Reply in 24h
              </span>
              <h2
                className="mt-4 font-display font-bold tracking-[-0.04em] text-ink"
                style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.03 }}
              >
                {heading}{' '}
                {italicWord && (
                  <span className="font-serif font-normal italic underline decoration-ink/35 decoration-2 underline-offset-[6px]">
                    {italicWord}
                  </span>
                )}
              </h2>
              <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-ink/82 sm:text-base">
                {subtext}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Fixed written quote', 'Fast mobile & SEO ready', '100% ownership'].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-ink/[0.08] px-3 py-1.5 text-xs font-bold text-ink"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[26px] border border-white/12 bg-ink p-6 text-pureWhite shadow-[0_28px_60px_-18px_rgba(0,0,0,0.5)] sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-electricLime/20 blur-2xl"
              />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-electricLime">
                  Direct &amp; Fast
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
                  Get your exact quote today.
                </h3>
                <div className="mt-5 space-y-2.5">
                  <Link
                    to="/contact"
                    onClick={() => trackEvent('cta_start_project', { location: 'service_bottom_cta' })}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-pureWhite"
                  >
                    <span>{primaryLabel}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('cta_whatsapp', { location: 'service_bottom_cta' })}
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-sm font-bold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono text-[10.5px] text-pureWhite/55">
                  <span>{SITE_CONFIG.email}</span>
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
