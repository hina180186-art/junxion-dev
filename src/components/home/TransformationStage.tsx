import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Gauge,
  Loader2,
  MessageCircle,
  Minus,
  MousePointerClick,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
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

/** Crisp bespoke luxury wristwatch product illustration (zero stock images, zero external loads) */
function LuxuryWatchVisual() {
  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      aria-hidden="true"
      className="h-full w-full max-w-[230px] drop-shadow-[0_24px_34px_rgba(0,0,0,0.85)]"
    >
      <defs>
        <linearGradient id="strapGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#141512" />
          <stop offset="28%" stopColor="#2A2C27" />
          <stop offset="72%" stopColor="#1C1D19" />
          <stop offset="100%" stopColor="#0E0F0C" />
        </linearGradient>
        <linearGradient id="bezelGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAECE6" />
          <stop offset="28%" stopColor="#5B5F55" />
          <stop offset="56%" stopColor="#D7F36A" stopOpacity="0.65" />
          <stop offset="82%" stopColor="#2F322B" />
          <stop offset="100%" stopColor="#B8BCB2" />
        </linearGradient>
        <radialGradient id="dialGrad" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#2D3028" />
          <stop offset="65%" stopColor="#131411" />
          <stop offset="100%" stopColor="#0A0B09" />
        </radialGradient>
        <radialGradient id="rimGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D7F36A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D7F36A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient lime rim glow behind watch */}
      <circle cx="130" cy="140" r="110" fill="url(#rimGlow)" />

      {/* Top & bottom leather straps */}
      <rect x="92" y="14" width="76" height="68" rx="12" fill="url(#strapGrad)" stroke="#393C34" strokeWidth="1" />
      <rect x="92" y="198" width="76" height="68" rx="12" fill="url(#strapGrad)" stroke="#393C34" strokeWidth="1" />
      {/* Subtle stitching */}
      <line x1="100" y1="26" x2="100" y2="70" stroke="#5A5E54" strokeDasharray="3 4" strokeWidth="1" />
      <line x1="160" y1="26" x2="160" y2="70" stroke="#5A5E54" strokeDasharray="3 4" strokeWidth="1" />
      <line x1="100" y1="210" x2="100" y2="254" stroke="#5A5E54" strokeDasharray="3 4" strokeWidth="1" />
      <line x1="160" y1="210" x2="160" y2="254" stroke="#5A5E54" strokeDasharray="3 4" strokeWidth="1" />

      {/* Crown */}
      <rect x="206" y="130" width="12" height="20" rx="4" fill="url(#bezelGrad)" />

      {/* Watch outer metallic case & bezel */}
      <circle cx="130" cy="140" r="80" fill="#181915" stroke="url(#bezelGrad)" strokeWidth="8" />
      <circle cx="130" cy="140" r="71" fill="url(#dialGrad)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />

      {/* Hour indices */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const r1 = i % 3 === 0 ? 52 : 56;
        const r2 = 63;
        return (
          <line
            key={i}
            x1={130 + Math.sin(angle) * r1}
            y1={140 - Math.cos(angle) * r1}
            x2={130 + Math.sin(angle) * r2}
            y2={140 - Math.cos(angle) * r2}
            stroke={i === 0 ? '#D7F36A' : '#E5E7E0'}
            strokeWidth={i % 3 === 0 ? 2.4 : 1.3}
            strokeLinecap="round"
          />
        );
      })}

      {/* Dial branding */}
      <text x="130" y="112" textAnchor="middle" fill="#A9A99F" fontSize="8" fontFamily="monospace" letterSpacing="2">
        CHRONO
      </text>

      {/* Sub-dial */}
      <circle cx="130" cy="168" r="14" stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
      <line x1="130" y1="168" x2="136" y2="160" stroke="#D7F36A" strokeWidth="1.3" strokeLinecap="round" />

      {/* Hands (10:10 luxury pose) */}
      <line x1="130" y1="140" x2="96" y2="120" stroke="#F4F1E9" strokeWidth="4" strokeLinecap="round" />
      <line x1="130" y1="140" x2="168" y2="108" stroke="#F4F1E9" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="130" y1="140" x2="130" y2="82" stroke="#D7F36A" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="130" cy="140" r="4.5" fill="#D7F36A" stroke="#141512" strokeWidth="1.5" />

      {/* Subtle glass reflection arc */}
      <path
        d="M 78 110 A 62 62 0 0 1 168 88"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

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
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-borderNeutral bg-ink shadow-[0_26px_64px_-22px_rgba(20,21,18,0.3)] select-none sm:aspect-[16/9] sm:rounded-[30px]"
    >
      {/* RIGHT BASE LAYER — AFTER: JUNXION LUXURY DARK STOREFRONT */}
      <div className="absolute inset-0 bg-ink text-pureWhite">
        {/* Ambient lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/4 h-72 w-72 rounded-full bg-electricLime/18 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-80 rounded-full bg-electricLime/10 blur-3xl"
        />

        {/* Sleek dark top navigation */}
        <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-5">
            <span className="font-display text-xs font-bold tracking-[0.08em] text-pureWhite sm:text-sm">
              JUNXION<span className="text-electricLime">.</span>
            </span>
            <div className="hidden items-center gap-4 text-[11px] text-pureWhite/60 md:flex">
              <span>Home</span>
              <span className="border-b border-electricLime pb-0.5 text-pureWhite">Products</span>
              <span>Pricing</span>
              <span>Stores</span>
              <span>Contact</span>
            </div>
          </div>
          <span className="rounded-md bg-electricLime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink shadow-[0_0_20px_rgba(215,243,106,0.45)] sm:px-3 sm:text-[11px]">
            After: JUNXION Build
          </span>
        </div>

        {/* Luxury Watch Hero Body */}
        <div className="relative grid h-[calc(100%-46px)] grid-cols-12 items-center gap-2 p-4 sm:gap-4 sm:px-8 sm:py-5">
          {/* Left Typography + CTA */}
          <div className="col-span-7 flex flex-col justify-center space-y-2 sm:col-span-6 sm:space-y-3">
            <p className="font-display text-lg font-bold uppercase leading-[0.98] tracking-[-0.03em] text-pureWhite sm:text-3xl lg:text-4xl">
              Timeless
              <span className="block">Precision</span>
            </p>
            <p className="font-serif text-xs italic text-pureWhite/70 sm:text-base">
              The Chrono Atelier — Engineered for daily wear.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-electricLime px-3 py-1.5 text-[10px] font-bold text-ink shadow-[0_0_24px_rgba(215,243,106,0.45)] sm:px-4 sm:py-2 sm:text-xs">
                <span>Order Now — Fast Delivery</span>
                <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.4} aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Right Watch Showcase + Quick Cart + WhatsApp Toast */}
          <div className="relative col-span-5 flex h-full items-center justify-center sm:col-span-6">
            <div className="flex h-[88%] max-h-[270px] w-full items-center justify-center">
              <LuxuryWatchVisual />
            </div>

            {/* Quick Cart glass card */}
            <div className="absolute bottom-9 right-0 hidden w-56 rounded-xl border border-white/15 bg-ink/80 p-3 backdrop-blur-xl shadow-floating md:block">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-pureWhite">
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
                  Quick Cart · 2 Items
                </span>
                <span className="font-mono text-electricLime tabular-nums">Rs. 14,500</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-1.5 rounded-full border border-electricLime/35 bg-electricLime/15 py-1 text-[10px] font-semibold text-electricLime">
                <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
                <span>Checkout on WhatsApp</span>
              </div>
            </div>

            {/* Floating WhatsApp Confirmation Toast */}
            <div className="absolute -bottom-1 right-0 left-auto hidden items-center gap-2.5 rounded-xl border border-electricLime/40 bg-[#1B2017]/92 px-3 py-2 backdrop-blur-xl shadow-[0_12px_30px_-8px_rgba(0,0,0,0.75)] sm:flex md:w-72">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                <MessageCircle className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold text-pureWhite sm:text-[11px]">
                  Order Confirmed via WhatsApp
                </p>
                <p className="truncate text-[10px] text-electricLime/90">
                  Instant Automated Reply
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEFT CLIPPED LAYER — BEFORE: CLUTTERED 2012 LIGHT-GREY STORE */}
      <div
        className="absolute inset-0 bg-[#E8E7E3] text-[#3F3E3A]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        {/* Classic 2012 Browser / Store Topbar */}
        <div className="flex items-center justify-between border-b border-[#B9B7B0] bg-[#D6D4CD] px-4 py-2.5 sm:px-6 sm:py-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-[#2E2D29] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-pureWhite sm:text-[11px]">
              Before: Outdated Site
            </span>
            <span className="hidden text-[11px] font-semibold text-[#4B4A45] sm:inline">
              Classic Goods &amp; Apparel
            </span>
          </div>
          <span className="hidden font-mono text-[10px] text-[#66645D] sm:inline">
            Best Prices Since 2012
          </span>
        </div>

        {/* Cluttered 2012 grey menu bar */}
        <div className="hidden items-center gap-3 border-b border-[#C5C3BC] bg-[#CBC9C2] px-6 py-1 text-[10px] text-[#4C4B46] sm:flex">
          <span>Home</span>
          <span>Products</span>
          <span>Support</span>
          <span>Shopping</span>
          <span>Catalog</span>
          <span>Contact</span>
          <span>Orders</span>
          <span>Help</span>
        </div>

        <div className="grid h-[calc(100%-64px)] grid-cols-12 gap-2.5 p-3 sm:gap-3 sm:p-4">
          {/* Cramped Left Category Sidebar */}
          <div className="col-span-3 hidden flex-col justify-between border border-[#C3C1BA] bg-[#DFDDD7] p-2 sm:flex">
            <div className="space-y-1">
              <p className="border-b border-[#C3C1BA] pb-1 text-[10px] font-bold text-[#3D3C38]">
                Categories
              </p>
              {['Men', 'Women', 'Watches', 'Shoes', 'Bags', 'Accessories', 'Offers'].map((cat) => (
                <p key={cat} className="truncate text-[10px] text-[#5F5D57] underline">
                  {cat}
                </p>
              ))}
            </div>
            <div className="mt-2 flex items-start gap-1 border border-[#C9A23F] bg-[#F5EDD2] p-1.5 text-[9px] font-semibold text-[#5C4911]">
              <AlertTriangle className="h-3 w-3 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Not optimized for mobile</span>
            </div>
          </div>

          {/* Cluttered Center Listing + Loading Spinner Box */}
          <div className="col-span-12 space-y-2 sm:col-span-6">
            <p className="border-b border-[#BDBBB4] pb-1 font-sans text-[11px] font-bold uppercase text-[#3A3935] sm:text-xs">
              Welcome to our website — Best prices since 2012
            </p>
            <p className="hidden text-[10px] leading-tight text-[#62605A] md:block">
              Browse our catalog of items below. To place an order, call our shop number or fill out the inquiry box on the right side.
            </p>

            {/* Product rows with loading spinner overlay */}
            <div className="relative space-y-1.5">
              {[
                { name: 'Classic Watch Item A', price: 'Rs. 14,500' },
                { name: 'Leather Strap Model B', price: 'Rs. 9,800' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between gap-2 border border-[#C4C2BB] bg-[#F2F1EE] p-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 border border-[#BDBBB4] bg-[#D6D4CD]" />
                    <div>
                      <p className="text-[10px] font-bold text-[#3D3C38]">{row.name}</p>
                      <p className="text-[9px] text-[#66645D]">{row.price}</p>
                    </div>
                  </div>
                  <span className="border border-[#9F9D96] bg-[#DCDAD4] px-2 py-0.5 text-[9px] text-[#3F3E3A]">
                    Click here to buy
                  </span>
                </div>
              ))}

              {/* Slow Loading Spinner Box */}
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded border border-[#BDBBB4] bg-white/95 px-3 py-2 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin text-[#6D6B64]" aria-hidden="true" />
                <span className="mt-1 font-mono text-[9px] font-semibold text-[#4B4A45]">
                  Loading image... 4.2s
                </span>
              </div>
            </div>

            {/* Ugly grey table */}
            <div className="hidden border border-[#BDBBB4] bg-[#F4F3F0] text-[9px] sm:block">
              <div className="grid grid-cols-4 border-b border-[#BDBBB4] bg-[#DAD8D1] px-2 py-1 font-bold">
                <span>Product</span>
                <span>Qty</span>
                <span>Status</span>
                <span>Price</span>
              </div>
              <div className="grid grid-cols-4 border-b border-[#D2D0C9] px-2 py-1">
                <span>Item 01</span>
                <span>1</span>
                <span>Call us</span>
                <span>Rs. 14,500</span>
              </div>
              <div className="grid grid-cols-4 px-2 py-1">
                <span>Item 02</span>
                <span>2</span>
                <span>Wait</span>
                <span>Rs. 9,800</span>
              </div>
            </div>
          </div>

          {/* Right Cluttered Form Widgets */}
          <div className="hidden flex-col gap-2 border border-[#C3C1BA] bg-[#DFDDD7] p-2 sm:col-span-3 sm:flex">
            <div className="space-y-1">
              <p className="text-[9px] font-bold">Search Items</p>
              <div className="h-5 border border-[#AAA8A1] bg-white" />
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-bold">Country Filter</p>
              <div className="h-5 border border-[#AAA8A1] bg-white px-1 text-[9px] leading-5 text-[#6A6862]">
                Select...
              </div>
            </div>
            <div className="mt-auto border border-[#BDBBB4] bg-[#ECEAE4] p-1.5 text-[9px] text-[#66645D]">
              Slow page · Confusing steps · Zero WhatsApp automation
            </div>
          </div>
        </div>
      </div>

      {/* Glowing Vertical Electric-Lime Divider + 44px Drag Handle */}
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
        className="absolute top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-ink bg-electricLime text-ink shadow-[0_0_26px_rgba(215,243,106,0.8)] transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pureWhite focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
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

  const unitPrice = 7250;
  const total = qty * unitPrice;

  return (
    <div className="overflow-hidden rounded-[22px] border border-borderNeutral bg-ink p-4 text-pureWhite shadow-[0_26px_64px_-22px_rgba(20,21,18,0.28)] sm:rounded-[30px] sm:p-7">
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
                  Chrono Atelier Classic — Obsidian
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
    <div className="overflow-hidden rounded-[22px] border border-borderNeutral bg-ink p-5 text-pureWhite shadow-[0_26px_64px_-22px_rgba(20,21,18,0.28)] sm:rounded-[30px] sm:p-8">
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

        {/* 3 Glassmorphic Mode Tabs */}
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
