import { CheckCircle2, CreditCard, MessageCircle, Package, Smartphone } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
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
      <div className="relative w-[240px] rounded-[38px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-600 p-[2px] shadow-[0_32px_72px_rgba(0,0,0,0.85)]">
        <div className="rounded-[36px] border-[4px] border-black bg-[#0E0F0D] p-3.5 text-pureWhite">
          <div className="mx-auto h-3.5 w-14 rounded-full bg-black" />
          <div className="mt-3 flex items-center justify-between border-b border-white/10 pb-2 text-xs font-bold">
            <span>Cart</span>
            <span className="text-electricLime">2 items</span>
          </div>
          <div className="mt-3 space-y-2 text-[11px]">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <span>Classic Watch</span>
              <span className="font-mono text-electricLime">Rs. 14,500</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <span>Leather Strap</span>
              <span className="font-mono text-pureWhite/70">Rs. 4,200</span>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-bold">
            <span>Total (COD)</span>
            <span className="font-mono text-electricLime">Rs. 18,700</span>
          </div>
          <div className="mt-3 rounded-full bg-electricLime py-2.5 text-center text-xs font-extrabold text-ink">
            1-Click Checkout
          </div>
        </div>
      </div>

      {/* Floating Check Badge */}
      <div className="absolute -right-2 bottom-10 hidden rounded-2xl border border-electricLime/45 bg-[#151812]/95 px-3 py-2 text-[10px] font-semibold text-pureWhite backdrop-blur-xl shadow-xl sm:flex sm:items-center sm:gap-2">
        <CheckCircle2 className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
        <span>WhatsApp Alert Ready</span>
      </div>
    </div>
  );
}

function ShopifyStage() {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-[28px] border border-white/12 bg-gradient-to-b from-[#171914] to-[#0B0C09] p-8 sm:p-12">
      <img
        src="/images/3d/service-shopify.png"
        alt="3D shopping bag asset for Shopify stores"
        loading="lazy"
        className="h-40 w-40 object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)] sm:h-52 sm:w-52"
      />
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-electricLime">
        COD Forms · WhatsApp Alerts · Mobile Galleries
      </p>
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
        title="Shopify Stores | JUNXION Digital Studio"
        description="High-converting Shopify stores built for mobile shoppers with 1-click COD checkout, automated WhatsApp order alerts, and clean product galleries."
        canonicalPath="/services/shopify-stores"
        jsonLd={SCHEMA}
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
