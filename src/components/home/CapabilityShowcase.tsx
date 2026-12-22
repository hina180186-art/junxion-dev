import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { MOTION_EASE, TILE_SPRING, useReducedMotion } from '../../lib/motion';
import { SITE_CONFIG } from '../../config/site';

type ShowcaseTab = 'booking' | 'ecommerce' | 'routing';

const TABS: Array<{ id: ShowcaseTab; label: string; shortLabel: string }> = [
  { id: 'booking', label: 'Booking & Lead Website', shortLabel: 'Booking site' },
  { id: 'ecommerce', label: 'Fast E-Commerce Store', shortLabel: 'E-commerce' },
  { id: 'routing', label: 'WhatsApp & AI Routing', shortLabel: 'WhatsApp routing' },
];

const BOOKING_SERVICES = ['Consultation', 'Follow-up', 'Full assessment'] as const;
const BOOKING_SLOTS = ['10:30 AM', '1:00 PM', '4:30 PM'] as const;

const STORE_VARIANTS = [
  { id: 'matte-black', label: 'Matte Ink', code: 'Finish A' },
  { id: 'warm-sand', label: 'Warm Canvas', code: 'Finish B' },
  { id: 'sage-moss', label: 'Graphite', code: 'Finish C' },
] as const;

const ROUTING_INTENTS = [
  {
    id: 'quote',
    label: 'Website quote',
    reply: 'Intent classified: New Website · Routing to scoping form + WhatsApp priority alert.',
    tag: 'BUILD',
  },
  {
    id: 'booking',
    label: 'Book a call',
    reply: 'Intent classified: Discovery Call · Sending time-slot prompt & calendar link.',
    tag: 'AUTOMATION',
  },
  {
    id: 'order',
    label: 'Store order',
    reply: 'Intent classified: Order Status · Triggering sheet lookup & structured reply draft.',
    tag: 'E-COMMERCE',
  },
] as const;

function BookingPreview() {
  const [selectedService, setSelectedService] = useState<string>(BOOKING_SERVICES[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(BOOKING_SLOTS[1]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-[20px] border border-borderNeutral bg-warmCanvas p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-ink" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
              Appointment Intake Demo
            </span>
          </div>
          <span className="rounded-full bg-pureWhite border border-borderNeutral px-2.5 py-0.5 font-mono text-xs text-ink/70">
            Live UI
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-technical text-ink/70 mb-2">
              1. Pick a service
            </p>
            <div className="flex flex-wrap gap-2">
              {BOOKING_SERVICES.map((svc) => {
                const active = svc === selectedService;
                return (
                  <button
                    key={svc}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedService(svc)}
                    className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-pureWhite'
                        : 'border-borderNeutral bg-pureWhite text-ink hover:border-ink/40'
                    }`}
                  >
                    {svc}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-technical text-ink/70 mb-2">
              2. Pick a time slot
            </p>
            <div className="flex flex-wrap gap-2">
              {BOOKING_SLOTS.map((slot) => {
                const active = slot === selectedSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSlot(slot)}
                    className={`min-h-[40px] rounded-[12px] border px-4 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-ink bg-electricLime text-ink'
                        : 'border-borderNeutral bg-pureWhite text-ink hover:border-ink/40'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-[20px] border border-ink bg-ink p-5 sm:p-6 text-pureWhite flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
            Generated WhatsApp Request
          </p>
          <div className="rounded-[14px] border border-warmCanvas/15 bg-softGraphite p-4 text-sm text-warmCanvas/90 leading-relaxed font-mono">
            &ldquo;Hello, booking request for{' '}
            <span className="text-electricLime font-semibold">{selectedService}</span> at{' '}
            <span className="text-electricLime font-semibold">{selectedSlot}</span>.&rdquo;
          </div>
        </div>
        <p className="text-xs text-warmCanvas/75 leading-relaxed">
          Visitors choose once and send a pre-formatted enquiry straight to WhatsApp with zero
          back-and-forth.
        </p>
      </div>
    </div>
  );
}

function EcommercePreview() {
  const [variantId, setVariantId] = useState<string>(STORE_VARIANTS[0].id);
  const [qty, setQty] = useState<number>(1);
  const activeVariant = STORE_VARIANTS.find((v) => v.id === variantId) ?? STORE_VARIANTS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-[20px] border border-borderNeutral bg-warmCanvas p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-ink" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
              Storefront Variant Selector
            </span>
          </div>
          <span className="rounded-full bg-pureWhite border border-borderNeutral px-2.5 py-0.5 font-mono text-xs text-ink/70">
            Interactive
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-5 aspect-square rounded-[16px] border border-borderNeutral bg-pureWhite flex items-center justify-center p-4">
            <div
              className={`h-24 w-24 rounded-[18px] border border-ink/20 transition-colors duration-200 ${
                variantId === 'matte-black'
                  ? 'bg-ink'
                  : variantId === 'warm-sand'
                  ? 'bg-warmCanvas'
                  : 'bg-softGraphite'
              }`}
            />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <p className="font-display text-lg font-bold text-ink">Signature Product Card</p>
              <p className="text-xs text-ink/70 mt-0.5">Select finish &amp; quantity</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STORE_VARIANTS.map((v) => {
                const active = v.id === variantId;
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setVariantId(v.id)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-ink bg-ink text-pureWhite'
                        : 'border-borderNeutral bg-pureWhite text-ink hover:border-ink/40'
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-borderNeutral bg-pureWhite px-2 py-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-warmCanvas text-ink"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-sm font-bold text-ink tabular-nums w-5 text-center">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((n) => Math.min(9, n + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-warmCanvas text-ink"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-[20px] border border-ink bg-ink p-5 sm:p-6 text-pureWhite flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
            Instant Cart Drawer State
          </p>
          <div className="rounded-[14px] border border-warmCanvas/15 bg-softGraphite p-4 space-y-2.5">
            <div className="flex items-center justify-between text-sm font-medium text-pureWhite">
              <span>{activeVariant.label}</span>
              <span className="font-mono text-electricLime tabular-nums">× {qty}</span>
            </div>
            <div className="flex items-center justify-between border-t border-warmCanvas/15 pt-2.5 text-xs text-warmCanvas/75">
              <span>SKU Variant</span>
              <span className="font-mono">{activeVariant.code}</span>
            </div>
          </div>
        </div>
        <div className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-electricLime px-4 py-2 text-xs font-semibold text-ink">
          <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
          <span>Ready for fast mobile checkout</span>
        </div>
      </div>
    </div>
  );
}

function RoutingPreview() {
  const [intentId, setIntentId] = useState<string>(ROUTING_INTENTS[0].id);
  const current = ROUTING_INTENTS.find((i) => i.id === intentId) ?? ROUTING_INTENTS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
      <div className="lg:col-span-7 rounded-[20px] border border-borderNeutral bg-warmCanvas p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between border-b border-borderNeutral pb-3">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-ink" strokeWidth={1.8} aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
              Incoming WhatsApp Trigger
            </span>
          </div>
          <span className="rounded-full bg-pureWhite border border-borderNeutral px-2.5 py-0.5 font-mono text-xs text-ink/70">
            Flow
          </span>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-technical text-ink/70">
            Tap an enquiry type to preview automated routing
          </p>
          <div className="flex flex-wrap gap-2">
            {ROUTING_INTENTS.map((item) => {
              const active = item.id === intentId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setIntentId(item.id)}
                  className={`min-h-[42px] rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'border-ink bg-ink text-pureWhite'
                      : 'border-borderNeutral bg-pureWhite text-ink hover:border-ink/40'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-[20px] border border-ink bg-ink p-5 sm:p-6 text-pureWhite flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-technical text-electricLime">
              CRM &amp; Sheet Sync
            </span>
            <span className="rounded-full border border-electricLime/40 bg-softGraphite px-2.5 py-0.5 font-mono text-xs text-electricLime">
              {current.tag}
            </span>
          </div>
          <div className="rounded-[14px] border border-warmCanvas/15 bg-softGraphite p-4 flex items-start gap-2.5 text-sm text-warmCanvas/90 leading-relaxed">
            <Sparkles className="h-4 w-4 shrink-0 text-electricLime mt-0.5" aria-hidden="true" />
            <span>{current.reply}</span>
          </div>
        </div>
        <p className="text-xs text-warmCanvas/75">
          Instant notification to {SITE_CONFIG.directorName} on WhatsApp, plus structured lead
          logging.
        </p>
      </div>
    </div>
  );
}

export function CapabilityShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('booking');
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="capability-showcase"
      aria-labelledby="capability-showcase-heading"
      className="scroll-mt-24 rounded-t-[28px] md:rounded-t-[32px] border-t border-borderNeutral bg-pureWhite py-16 text-ink md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8 md:mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — Interactive capability preview
            </p>
            <h2
              id="capability-showcase-heading"
              className="font-section-h2 mt-3 font-bold text-ink"
            >
              Built to convert, not just sit online.
            </h2>
            <p className="mt-3 text-base text-ink/75 leading-relaxed">
              Tap through live coded flows demonstrating the UX systems we engineer — illustrative
              demos, not client work.
            </p>
          </div>

          <span className="inline-flex self-start lg:self-auto items-center rounded-full border border-borderNeutral bg-warmCanvas px-3.5 py-1.5 font-mono text-xs uppercase tracking-technical text-ink/75">
            Interactive capability preview
          </span>
        </div>

        {/* Interactive Tab Bar */}
        <div
          role="tablist"
          aria-label="Interactive capability previews"
          className="mb-6 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                  active
                    ? 'text-pureWhite'
                    : 'border border-borderNeutral bg-warmCanvas/70 text-ink hover:border-ink/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="capability-tab-pill"
                    transition={reducedMotion ? { duration: 0 } : TILE_SPRING}
                    className="absolute inset-0 -z-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Preview Stage */}
        <div className="rounded-[24px] md:rounded-[28px] border border-borderNeutral bg-pureWhite p-4 sm:p-6 shadow-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: MOTION_EASE }}
            >
              {activeTab === 'booking' && <BookingPreview />}
              {activeTab === 'ecommerce' && <EcommercePreview />}
              {activeTab === 'routing' && <RoutingPreview />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-borderNeutral pt-5">
          <p className="text-sm text-ink/75">
            Every flow is custom-built to match your business goals and written scope.
          </p>
          <Link
            to="/contact"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
          >
            <span>Scope a custom build</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
