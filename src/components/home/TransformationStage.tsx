import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  Calendar,
  Check,
  CheckCircle2,
  Gauge,
  MessageCircle,
  Minus,
  MousePointerClick,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';

type StageTab = 'compare' | 'demo' | 'speed';
type DemoTab = 'cart' | 'booking' | 'whatsapp';

const TRUST_PILLS = [
  { label: 'Fast on Every Phone', icon: Smartphone },
  { label: '1-Tap WhatsApp Leads', icon: MessageCircle },
  { label: '100% Owned by You', icon: ShieldCheck },
] as const;

const SPEED_STANDARDS = [
  { metric: '90+', label: 'Mobile Speed', detail: 'Lazy 3D & lean bundles' },
  { metric: '100', label: 'Accessibility', detail: 'Keyboard, focus & AA contrast' },
  { metric: '100', label: 'SEO Score', detail: 'Semantic HTML & JSON-LD' },
  { metric: '<0.05', label: 'Near-Zero CLS', detail: 'Metric-matched fonts & slots' },
] as const;

function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(12, Math.min(88, Math.round(pct))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((s) => Math.max(12, s - 6));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((s) => Math.min(88, s + 6));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplit(12);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplit(88);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        updateFromClientX(e.clientX);
      }}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-borderNeutral bg-ink shadow-[0_26px_64px_-22px_rgba(20,21,18,0.28)] select-none sm:aspect-[16/10] sm:rounded-[32px]"
    >
      {/* RIGHT LAYER (Full base): AFTER — High-Converting Dark & Lime JUNXION Build */}
      <div className="absolute inset-0 bg-ink text-pureWhite">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-electricLime/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-72 rounded-full bg-electricLime/10 blur-3xl"
        />

        {/* Top bar */}
        <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-electricLime" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-pureWhite/85">
              Modern Storefront
            </span>
          </div>
          <span className="rounded-full border border-electricLime/45 bg-electricLime/15 px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-electricLime">
            After · JUNXION Build
          </span>
        </div>

        {/* Rich multi-business storefront + mobile cart + WhatsApp card */}
        <div className="relative grid h-[calc(100%-48px)] grid-cols-12 gap-3 p-4 sm:gap-5 sm:p-6">
          <div className="col-span-12 flex flex-col justify-between sm:col-span-7">
            <div className="space-y-2.5 sm:space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-electricLime">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Clear Offer Above The Fold
              </span>
              <p className="font-display text-xl font-bold leading-[1.06] tracking-tight text-pureWhite sm:text-3xl lg:text-4xl">
                Order, book, or chat in{' '}
                <span className="font-serif font-normal italic text-electricLime">one tap.</span>
              </p>
              <p className="hidden max-w-sm text-xs leading-relaxed text-pureWhite/70 sm:block sm:text-sm">
                Built for speed, crisp product hierarchy, and instant WhatsApp confirmation on every phone.
              </p>
            </div>

            {/* Storefront mini cards */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                <div className="h-10 rounded-xl bg-gradient-to-br from-electricLime/30 to-white/[0.04] sm:h-16" />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="h-2.5 w-16 rounded-full bg-pureWhite/80" />
                  <span className="rounded-full bg-electricLime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                    Add
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-electricLime/30 bg-white/[0.06] p-3 backdrop-blur-md">
                <div className="h-10 rounded-xl bg-gradient-to-br from-white/15 to-electricLime/20 sm:h-16" />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="h-2.5 w-14 rounded-full bg-pureWhite/80" />
                  <span className="rounded-full bg-electricLime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                    Book
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column floating mobile cart + WhatsApp confirmation */}
          <div className="hidden flex-col justify-between gap-3 sm:col-span-5 sm:flex">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl shadow-floating">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pureWhite">
                  <ShoppingBag className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
                  Quick Cart
                </span>
                <span className="font-mono text-[11px] text-electricLime tabular-nums">2 items</span>
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-xl bg-white/[0.05] px-3 py-2 text-xs text-pureWhite/85">
                  <span>Signature Package</span>
                  <Check className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-xl bg-electricLime px-3 py-2 text-xs font-bold text-ink">
                  <span>Confirm on WhatsApp</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-electricLime/45 bg-ink/85 p-3.5 backdrop-blur-xl shadow-[0_0_28px_-8px_rgba(215,243,106,0.35)]">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-electricLime text-ink">
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-pureWhite">New Order &amp; Enquiry</p>
                  <p className="mt-0.5 text-[11px] text-pureWhite/70 leading-snug">
                    Instant WhatsApp summary routed straight to your phone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEFT CLIPPED LAYER: BEFORE — Outdated Cluttered Generic Site */}
      <div
        className="absolute inset-0 bg-[#DFDDD6] text-[#4E4C46]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <div className="flex items-center justify-between border-b border-[#BDB9AF] bg-[#D0CDC5] px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9D998F]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55524B]">
              Generic Page
            </span>
          </div>
          <span className="rounded border border-[#A6A298] bg-[#ECEAE4] px-2.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.1em] text-[#3F3D37]">
            Before · Outdated Site
          </span>
        </div>

        <div className="grid h-[calc(100%-48px)] grid-cols-12 gap-3 p-4 sm:gap-4 sm:p-6">
          <div className="col-span-12 space-y-2.5 sm:col-span-8">
            <div className="inline-block border border-[#B0ACA2] bg-[#ECEAE4] px-2 py-0.5 text-[10px] font-mono uppercase">
              Slow Cluttered Layout
            </div>
            <div className="h-6 w-4/5 rounded bg-[#B8B4AA] sm:h-9" />
            <div className="h-3.5 w-3/5 rounded bg-[#C4C0B7]" />
            <div className="h-2.5 w-full rounded bg-[#CCC8C0]" />
            <div className="h-2.5 w-5/6 rounded bg-[#CCC8C0]" />
            <div className="mt-3 grid grid-cols-3 gap-2 pt-2">
              <div className="h-14 rounded border border-[#BDB9AF] bg-[#D3D0C8] sm:h-24" />
              <div className="h-14 rounded border border-[#BDB9AF] bg-[#D3D0C8] sm:h-24" />
              <div className="h-14 rounded border border-[#BDB9AF] bg-[#D3D0C8] sm:h-24" />
            </div>
            <p className="pt-1 font-mono text-[11px] text-[#5E5B54]">
              Unclear button · Tiny mobile text · No instant WhatsApp reply
            </p>
          </div>
          <div className="hidden flex-col gap-2.5 sm:col-span-4 sm:flex">
            <div className="h-20 rounded border border-dashed border-[#A6A298] bg-[#E8E6E0] p-3 text-[11px] text-[#66625B]">
              Wall of text with no clear offer
            </div>
            <div className="h-20 rounded border border-dashed border-[#A6A298] bg-[#E8E6E0] p-3 text-[11px] text-[#66625B]">
              Confusing checkout &amp; dead links
            </div>
            <div className="h-9 w-28 rounded bg-[#9E9B92]" />
          </div>
        </div>
      </div>

      {/* Vertical Glowing Electric-Lime Divider Line + Touch-Friendly 44px Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-electricLime shadow-[0_0_16px_rgba(215,243,106,0.95)]"
        style={{ left: `${split}%` }}
      />
      <button
        type="button"
        role="slider"
        aria-label="Compare before and after website"
        aria-valuemin={12}
        aria-valuemax={88}
        aria-valuenow={split}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ left: `${split}%`, touchAction: 'none' }}
        className="absolute top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-ink bg-electricLime text-ink shadow-[0_0_24px_rgba(215,243,106,0.75)] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pureWhite focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      >
        <ArrowLeftRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  );
}

function LiveInteractiveDemo() {
  const [demoTab, setDemoTab] = useState<DemoTab>('cart');
  const [qty, setQty] = useState(1);
  const [slot, setSlot] = useState('4:00 PM');
  const [replyStep, setReplyStep] = useState(0);
  const reducedMotion = useReducedMotion();

  const unitPrice = 4500;
  const total = qty * unitPrice;

  return (
    <div className="overflow-hidden rounded-[24px] border border-borderNeutral bg-ink p-4 text-pureWhite shadow-[0_26px_64px_-22px_rgba(20,21,18,0.28)] sm:rounded-[32px] sm:p-7">
      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interactive demo modes">
          {[
            { id: 'cart' as const, label: 'Online Store Cart', icon: ShoppingBag },
            { id: 'booking' as const, label: 'Service Booking', icon: Calendar },
            { id: 'whatsapp' as const, label: 'AI WhatsApp Auto-Reply', icon: MessageCircle },
          ].map(({ id, label, icon: Icon }) => {
            const active = demoTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDemoTab(id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-electricLime bg-electricLime text-ink'
                    : 'border-white/15 bg-white/[0.05] text-pureWhite/80 hover:border-electricLime/50 hover:text-pureWhite'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-electricLime">
          Interactive Sample UI
        </span>
      </div>

      {/* Live Demo Stage */}
      <div className="mt-5 min-h-[260px] rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-6">
        <AnimatePresence mode="wait">
          {demoTab === 'cart' && (
            <motion.div
              key="cart"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: JUNXION_EASE }}
              className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-7 space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-electricLime">
                  Shopify &amp; E-Commerce Flow
                </p>
                <h3 className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                  Classic Cotton Hoodie — Charcoal
                </h3>
                <p className="text-sm text-pureWhite/70">
                  Customers pick quantity and confirm their order straight into WhatsApp or checkout without confusion.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 pt-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/80 p-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-pureWhite hover:bg-electricLime hover:text-ink transition-colors"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-[28px] text-center font-mono text-sm font-bold tabular-nums text-pureWhite">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => Math.min(9, q + 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.08] text-pureWhite hover:bg-electricLime hover:text-ink transition-colors"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <span className="font-display text-2xl font-bold text-electricLime tabular-nums">
                    Rs. {total.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="md:col-span-5 rounded-2xl border border-electricLime/35 bg-ink/85 p-5 space-y-3">
                <div className="flex justify-between text-sm text-pureWhite/75">
                  <span>Items ({qty})</span>
                  <span className="font-mono tabular-nums">Rs. {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-pureWhite/75">
                  <span>Delivery</span>
                  <span className="font-mono text-electricLime">Confirmed on chat</span>
                </div>
                <div className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-electricLime px-4 text-sm font-semibold text-ink">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order to WhatsApp</span>
                </div>
              </div>
            </motion.div>
          )}

          {demoTab === 'booking' && (
            <motion.div
              key="booking"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: JUNXION_EASE }}
              className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-7 space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-electricLime">
                  Gyms · Clinics · Salons · Studios
                </p>
                <h3 className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                  Pick a time slot that fits your day.
                </h3>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {['11:00 AM', '2:00 PM', '4:00 PM', '6:30 PM'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`min-h-[44px] rounded-full border px-4 font-mono text-xs font-semibold transition-colors ${
                        slot === s
                          ? 'border-electricLime bg-electricLime text-ink'
                          : 'border-white/15 bg-white/[0.06] text-pureWhite hover:border-electricLime/60'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-5 rounded-2xl border border-electricLime/35 bg-ink/85 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-electricLime">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                    Slot Selected
                  </span>
                </div>
                <p className="font-display text-2xl font-bold text-pureWhite tabular-nums">{slot}</p>
                <p className="text-xs text-pureWhite/70">
                  Booking details send straight to your WhatsApp with zero back-and-forth calls.
                </p>
              </div>
            </motion.div>
          )}

          {demoTab === 'whatsapp' && (
            <motion.div
              key="whatsapp"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2, ease: JUNXION_EASE }}
              className="space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-electricLime">
                  24/7 Automated Chat Preview
                </p>
                <div className="flex gap-2">
                  {['Price List', 'Location', 'Book Slot'].map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setReplyStep(idx)}
                      className={`min-h-[38px] rounded-full border px-3 text-xs font-semibold transition-colors ${
                        replyStep === idx
                          ? 'border-electricLime bg-electricLime text-ink'
                          : 'border-white/15 bg-white/[0.06] text-pureWhite/80 hover:border-electricLime/50'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2.5 pt-2">
                <div className="ml-auto max-w-xs rounded-2xl rounded-tr-sm border border-white/10 bg-white/[0.09] px-4 py-2.5 text-sm text-pureWhite">
                  {replyStep === 0 && 'Hi, can you share your packages?'}
                  {replyStep === 1 && 'Where are you located and open hours?'}
                  {replyStep === 2 && 'I want to book a consultation tomorrow.'}
                </div>
                <div className="max-w-md rounded-2xl rounded-tl-sm border border-electricLime/40 bg-electricLime/15 px-4 py-3 text-sm text-pureWhite">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
                    AI Bot · Replied in ~3s
                  </span>
                  {replyStep === 0 &&
                    'Assalam-o-Alaikum! Here is our quick menu of options. Reply 1 to get a written custom quote.'}
                  {replyStep === 1 &&
                    'We are open daily 10 AM – 8 PM. Tap to view the map pin or book a quick call anytime.'}
                  {replyStep === 2 &&
                    'Great! Pick 11:00 AM, 3:00 PM, or 6:00 PM and our team will confirm instantly.'}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function VerifiedSpeedPanel() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-borderNeutral bg-ink p-5 text-pureWhite shadow-[0_26px_64px_-22px_rgba(20,21,18,0.28)] sm:rounded-[32px] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-electricLime">
            Verified on junxion.dev
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-pureWhite">
            Engineered to pass strict mobile checks.
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-electricLime/45 bg-electricLime/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-electricLime">
          <Gauge className="h-4 w-4" aria-hidden="true" />
          Lighthouse Mobile
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {SPEED_STANDARDS.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl transition-colors hover:border-electricLime/45 sm:p-5"
          >
            <p className="font-display text-3xl font-bold tracking-[-0.03em] text-electricLime tabular-nums sm:text-4xl">
              {item.metric}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-pureWhite">{item.label}</p>
            <p className="mt-1 text-xs leading-snug text-pureWhite/65">{item.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/55">
        Studio site standards — not fabricated client performance claims.
      </p>
    </div>
  );
}

export function TransformationStage() {
  const [activeTab, setActiveTab] = useState<StageTab>('compare');
  const reducedMotion = useReducedMotion();

  const tabs: Array<{ id: StageTab; label: string; icon: typeof ArrowLeftRight }> = [
    { id: 'compare', label: 'Before vs. After', icon: ArrowLeftRight },
    { id: 'demo', label: 'Live Interactive Demo', icon: MousePointerClick },
    { id: 'speed', label: 'Verified Speed', icon: Gauge },
  ];

  return (
    <section
      id="transformation-stage"
      aria-labelledby="transformation-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-pureWhite py-14 text-ink sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
            — Transformation Stage
          </p>
          <h2
            id="transformation-heading"
            className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
          >
            See the difference before you spend.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-base">
            Slide the handle, test live flows, or inspect our verified mobile speed standards.
          </p>
        </div>

        {/* 3 Glassmorphic Mode Tabs with layoutId pill */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Preview modes"
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-borderNeutral bg-warmCanvas/85 p-1.5 backdrop-blur-md shadow-card sm:flex-nowrap sm:rounded-full"
          >
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:text-sm ${
                    active ? 'text-pureWhite' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="transformation-mode-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 -z-0 rounded-full bg-ink shadow-[0_6px_18px_-6px_rgba(20,21,18,0.4)]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 ${
                      active ? 'text-electricLime' : 'text-ink/70'
                    }`}
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage Panel */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: JUNXION_EASE }}
            >
              {activeTab === 'compare' && <BeforeAfterSlider />}
              {activeTab === 'demo' && <LiveInteractiveDemo />}
              {activeTab === 'speed' && <VerifiedSpeedPanel />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 Clean Trust Pills */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
          {TRUST_PILLS.map(({ label, icon: Icon }) => (
            <span
              key={label}
              className="inline-flex min-h-[40px] w-full max-w-xs items-center justify-center gap-2 rounded-full border border-borderNeutral bg-warmCanvas/65 px-4 py-2 text-xs font-semibold text-ink sm:w-auto sm:text-sm"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-electricLime">
                <Icon className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
