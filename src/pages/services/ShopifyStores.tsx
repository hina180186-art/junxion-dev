import { motion } from 'framer-motion';
import { BatteryCharging, CheckCircle2, CreditCard, MessageCircle, Package, Signal, Smartphone, Wifi } from 'lucide-react';
import { buildServiceJsonLd, SeoHead } from '../../components/SeoHead';
import {
  ServiceFaqSection,
  ServiceFeaturesCreamSection,
  ServiceHeroShell,
  ServiceLimeCtaBand,
  ServiceSubNichesSection,
  ServiceTimelineSection,
} from '../../components/services/ServicePageParts';

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://junxion.dev/services' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Shopify Stores',
      item: 'https://junxion.dev/services/shopify-stores',
    },
  ],
};

function ShopifyRightVisual() {
  return (
    <div className="relative mx-auto flex max-w-[400px] items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-electricLime/20 blur-[90px]"
      />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: 'perspective(1200px) rotateY(-8deg) rotate(2deg)' }}
        className="relative h-[488px] w-[236px] rounded-[42px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-600 p-[2px] shadow-[20px_34px_74px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,255,255,0.35)]"
      >
        <span aria-hidden="true" className="absolute -left-[3px] top-[92px] h-5 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[132px] h-10 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[182px] h-10 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -right-[3px] top-[150px] h-14 w-[3px] rounded-r bg-zinc-500" />

        <div className="flex h-full flex-col justify-between rounded-[40px] border-[4px] border-black bg-[#0E0F0D] p-3.5 text-pureWhite">
          <div>
            <div className="flex items-center justify-between px-1 text-[9px] font-semibold">
              <span>9:41</span>
              <span className="h-3.5 w-14 rounded-full bg-black" />
              <span className="flex items-center gap-0.5" aria-hidden="true">
                <Signal className="h-2.5 w-2.5" />
                <Wifi className="h-2.5 w-2.5" />
                <BatteryCharging className="h-3 w-3 text-electricLime" />
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-2 text-xs font-bold">
              <span>Shopping Bag</span>
              <span className="text-electricLime">2 items</span>
            </div>
            <div className="mt-3 space-y-2.5 text-[11px]">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <span>Classic Watch</span>
                <span className="font-mono text-electricLime">Rs. 14,500</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <span>Leather Strap</span>
                <span className="font-mono text-pureWhite/70">Rs. 4,200</span>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-electricLime/30 bg-electricLime/[0.08] p-2.5 text-[10px] text-electricLime">
              Free Delivery · Cash on Delivery
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-bold">
              <span>Total</span>
              <span className="font-mono text-electricLime">Rs. 18,700</span>
            </div>
            <div className="rounded-full bg-electricLime py-2.5 text-center text-xs font-extrabold text-ink">
              1-Click Checkout
            </div>
            <div className="mx-auto h-1 w-20 rounded-full bg-white/30" aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      {/* Floating Check Badge positioned cleanly in empty lower-left space */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-6 bottom-36 hidden rounded-2xl border border-electricLime/45 bg-[#151812]/95 px-3 py-2 text-[10px] font-semibold text-pureWhite backdrop-blur-xl shadow-xl sm:flex sm:items-center sm:gap-2"
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
        <span>WhatsApp Alert Ready</span>
      </motion.div>
    </div>
  );
}

function ShopifyStage() {
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="mx-auto max-w-5xl overflow-hidden rounded-[26px] border border-white/12 bg-gradient-to-br from-[#161913] via-[#10120E] to-[#0B0C09] p-5 shadow-[0_32px_80px_rgba(0,0,0,0.65)] sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-pureWhite/60">
          Product &amp; COD Checkout Preview
        </span>
        <span className="rounded-full border border-electricLime/40 bg-electricLime/10 px-3 py-0.5 font-mono text-[10px] font-semibold text-electricLime">
          Example Preview
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Compact Product Card + Variant Selector */}
        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:flex-row sm:items-center lg:col-span-5">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#1B1F17] p-3">
            <img
              src="/images/3d/service-shopify.webp"
              alt="Shopify store product preview"
              width={320}
              height={320}
              loading="eager"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-electricLime">
              Store Item
            </p>
            <p className="mt-1 font-display text-base font-bold text-pureWhite">
              Essential Apparel Item
            </p>
            <p className="mt-2 font-mono text-[10px] text-pureWhite/55">Select size</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {sizes.map((sz, i) => (
                <span
                  key={sz}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-[11px] font-bold ${
                    i === 1
                      ? 'border-electricLime bg-electricLime text-ink'
                      : 'border-white/15 bg-white/[0.04] text-pureWhite/75'
                  }`}
                >
                  {sz}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Middle: Cash on Delivery Checkout Line */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pureWhite/55">
              Checkout Method
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-electricLime/45 bg-electricLime/[0.1] px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-pureWhite">
                <CreditCard className="h-4 w-4 text-electricLime" aria-hidden="true" />
                <span>Cash on Delivery (COD)</span>
              </span>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-electricLime" aria-hidden="true" />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-pureWhite/65">
              Single-screen mobile address form built for fast local checkout with zero account wall.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-pureWhite/70">
            <span>Delivery Option</span>
            <span className="font-semibold text-electricLime">Nationwide COD</span>
          </div>
        </div>

        {/* Right: Order Placed -> WhatsApp Alert */}
        <div className="flex flex-col justify-between rounded-2xl border border-electricLime/35 bg-electricLime/[0.07] p-5 lg:col-span-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-electricLime">
              Confirmation Flow
            </p>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-pureWhite">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electricLime text-[10px] font-bold text-ink">
                  1
                </span>
                <span className="font-semibold">Order Placed</span>
              </div>
              <div className="ml-3 h-3 w-[1px] bg-electricLime/40" aria-hidden="true" />
              <div className="flex items-center gap-2 text-pureWhite">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-ink">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-semibold">WhatsApp Alert Sent</span>
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] text-pureWhite/65">
            Instant buyer confirmation
          </p>
        </div>
      </div>
    </div>
  );
}

const SUB_NICHES = [
  {
    num: '01',
    badge: 'Apparel',
    title: 'Retail & Fashion Storefronts',
    description: 'Clean collection grids, size guides, and thumb-friendly mobile product pages.',
  },
  {
    num: '02',
    badge: 'Flagship',
    title: 'Single-Product Launches',
    description: 'High-focus landing storefront built to drive fast purchases on one hero offer.',
  },
  {
    num: '03',
    badge: 'Beauty',
    title: 'Cosmetics & Beauty Brands',
    description: 'Tactile product storytelling, bundles, and clean trust-building galleries.',
  },
  {
    num: '04',
    badge: 'Wholesale',
    title: 'B2B & Wholesale Ordering',
    description: 'Bulk order forms, tier pricing inquiries, and direct WhatsApp sales routing.',
  },
];

const FEATURES = [
  {
    icon: CreditCard,
    title: '1-Click Cash on Delivery',
    description: 'Streamlined local COD checkout forms designed to reduce cart drop-offs.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Order Alerts',
    description: 'Automated customer confirmation and quick support chat links built in.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Product Pages',
    description: 'Sticky add-to-cart, clean galleries, and fast load on mobile connections.',
  },
  {
    icon: Package,
    title: 'Inventory & Shipping Setup',
    description: 'Shipping zones, local payment gateways, and essential apps configured cleanly.',
  },
];

const STEPS = [
  { num: '01', title: 'Store Strategy', description: 'Catalog structure, collections, and checkout plan.' },
  { num: '02', title: 'Shopify Theme Build', description: 'Tailored storefront designed for mobile shoppers.' },
  { num: '03', title: 'Products & Collections', description: 'Product uploads, variants, and clean imagery.' },
  { num: '04', title: 'COD & Payments Setup', description: 'Local shipping rules, gateways, and WhatsApp.' },
  { num: '05', title: 'Launch & Handover', description: 'Test order QA plus easy admin training.' },
];

const FAQS = [
  {
    q: 'Can you set up Cash on Delivery (COD)?',
    a: 'Yes. We configure clean 1-click COD checkout forms suited for local buyers alongside online payment gateways when needed.',
  },
  {
    q: 'Which Shopify plan do I need?',
    a: 'Most new stores start smoothly on Shopify Basic. We guide you through setup so the store stays directly under your own account.',
  },
  {
    q: 'How do I fulfill orders?',
    a: 'You manage orders from the Shopify app on your phone — with optional automated WhatsApp confirmation messages to buyers.',
  },
  {
    q: 'Will you help import my products?',
    a: 'Yes. Initial product upload, collection mapping, and variant setup are scoped cleanly right inside your project quote.',
  },
];

export function ShopifyStores() {
  return (
    <>
      <SeoHead
        title="Shopify Store Development & COD Setup in Pakistan | JUNXION"
        description="High-converting Shopify stores built in Gujranwala for Pakistani and global e-commerce brands — mobile checkout, COD optimization, and WhatsApp order alerts."
        canonicalPath="/services/shopify-stores"
        jsonLd={[SCHEMA, ...buildServiceJsonLd({
          name: 'Shopify Stores',
          description: 'High-converting Shopify stores built for mobile shoppers with COD checkout and automated WhatsApp order alerts.',
          path: '/services/shopify-stores',
          faqs: FAQS,
        })]}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="03 · Services · Shopify Stores"
          titleLine1="Stores built to turn"
          titleItalic="visitors into buyers."
          description="High-converting Shopify stores for local and global e-commerce — fast checkout, COD optimization, and WhatsApp order confirmation."
          primaryCtaLabel="Launch your store"
          whatsappMessage="Hi JUNXION, I'd like a quote for a Shopify store."
          rightVisual={<ShopifyRightVisual />}
          bottomStage={<ShopifyStage />}
        />

        <ServiceSubNichesSection
          eyebrow="Sub-Niches"
          heading="E-Commerce Models We Build"
          items={SUB_NICHES}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Conversion"
          heading="Designed for Conversion"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="Process"
          heading="Step-by-Step Build"
          steps={STEPS}
        />

        <ServiceFaqSection heading="E-Commerce FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Let's build your"
          italicWord="Shopify store today."
          subtext="Share your product count and launch goals — get a fixed written quote within 24 hours."
          whatsappMessage="Hi JUNXION, I want to launch a Shopify store."
        />
      </main>
    </>
  );
}
