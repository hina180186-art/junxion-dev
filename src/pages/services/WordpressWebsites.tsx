import { BookOpen, Globe, ShieldCheck, Video } from 'lucide-react';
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
      name: 'WordPress Websites',
      item: 'https://junxion.dev/services/wordpress-websites',
    },
  ],
};

function WordpressHeroStage() {
  return (
    <div className="relative mx-auto max-w-5xl rounded-[28px] border border-white/15 bg-[#0D0F0B] p-4 shadow-[0_36px_90px_rgba(0,0,0,0.85)] sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-mono text-[10px] text-pureWhite/55">wp-admin · Gutenberg Block Editor</span>
        <span className="rounded-full bg-electricLime/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-electricLime">
          Easy Edit Mode
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
        {/* Clean Gutenberg Block Editor */}
        <div className="rounded-2xl border border-white/10 bg-[#151813] p-4 md:col-span-8 sm:p-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {['Hero Section', 'Service Cards', 'Image Gallery', 'Booking CTA', 'FAQ Block', 'Contact Form'].map(
              (block, i) => (
                <div
                  key={block}
                  className={`rounded-xl border p-3.5 text-center text-xs font-semibold ${
                    i === 0
                      ? 'border-electricLime/50 bg-electricLime/12 text-electricLime'
                      : 'border-white/10 bg-white/[0.04] text-pureWhite/80'
                  }`}
                >
                  {block}
                </div>
              )
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-[11px] text-pureWhite/65">
            <span>Click any block to swap text or photos</span>
            <span className="font-bold text-electricLime">Update ✓</span>
          </div>
        </div>

        {/* Mobile Live Preview */}
        <div className="mx-auto w-[184px] rounded-[30px] bg-gradient-to-b from-zinc-500 to-zinc-800 p-[2px] shadow-[0_24px_48px_rgba(0,0,0,0.75)] md:col-span-4">
          <div className="rounded-[28px] border-[3px] border-black bg-[#F4F1E9] p-3 text-ink">
            <div className="mx-auto h-3 w-12 rounded-full bg-black" />
            <p className="mt-3 font-mono text-[8px] font-bold uppercase tracking-wider text-ink/55">
              Live Mobile View
            </p>
            <p className="mt-1 font-display text-sm font-bold leading-snug">
              Editable business website.
            </p>
            <div className="mt-2.5 h-16 rounded-xl bg-ink/10" />
            <div className="mt-2.5 rounded-full bg-ink py-1.5 text-center text-[10px] font-bold text-electricLime">
              Call or WhatsApp
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SUB_NICHES = [
  {
    num: '01',
    badge: 'Corporate',
    title: 'Corporate Company Sites',
    description: 'Clean, structured company websites built for easy editing and Google visibility.',
  },
  {
    num: '02',
    badge: 'Booking',
    title: 'Clinic & Service Booking',
    description: 'Service menus, appointment slots, and direct WhatsApp inquiry hooks.',
  },
  {
    num: '03',
    badge: 'Publishing',
    title: 'Blogs & Content Portals',
    description: 'Fast article publishing structured cleanly for SEO and social sharing.',
  },
  {
    num: '04',
    badge: 'E-Commerce',
    title: 'WooCommerce Online Shops',
    description: 'Manage products, stock, coupons, and COD orders inside one familiar dashboard.',
  },
];

const FEATURES = [
  {
    icon: Globe,
    title: 'Zero Heavy Page Builders',
    description: 'Custom Gutenberg blocks keep your WordPress site clean, maintainable, and fast.',
  },
  {
    icon: Video,
    title: 'Easy Admin Handover',
    description: 'Short video walkthroughs so you can update text, photos, and pages confidently.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Backups',
    description: 'Hardened admin setup with automated backup routines for peace of mind.',
  },
  {
    icon: BookOpen,
    title: 'SEO-Ready Foundations',
    description: 'Clean headings, sitemap, metadata, and mobile layout configured at launch.',
  },
];

const STEPS = [
  { num: '01', title: 'Custom UI Concept', description: 'Page layouts designed around your business goals.' },
  { num: '02', title: 'Lightweight WP Build', description: 'Clean Gutenberg architecture with minimal plugins.' },
  { num: '03', title: 'Content & Video Guides', description: 'Pages loaded plus walkthrough videos for your team.' },
  { num: '04', title: 'Launch & SEO Check', description: 'Backups, mobile QA, and Google indexing setup.' },
];

const FAQS = [
  {
    q: 'Can I really edit everything myself?',
    a: 'Yes. We organize every section into simple, labelled blocks so you can swap headlines, images, prices, or blog posts without touching code.',
  },
  {
    q: 'Will my WordPress site load fast?',
    a: 'Yes — by avoiding bloated multi-purpose themes and heavy plugins, we keep pages lightweight, responsive, and fast on mobile.',
  },
  {
    q: 'Do you provide training?',
    a: 'Every handover includes clear short video guides walking through your exact dashboard and common edits.',
  },
  {
    q: 'What about plugin updates?',
    a: 'We keep the plugin count lean and configure automatic backups so maintenance stays simple and predictable.',
  },
];

export function WordpressWebsites() {
  return (
    <>
      <SeoHead
        title="WordPress Websites | JUNXION Digital Studio"
        description="Clean, fast, easy-to-manage WordPress websites built with lightweight Gutenberg blocks, WooCommerce support, and handover video guides."
        canonicalPath="/services/wordpress-websites"
        jsonLd={SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="02 · Services · WordPress Websites"
          titleLine1="Manage your site"
          titleItalic="without touching code."
          description="Clean, fast, easy-to-manage WordPress sites built with custom Gutenberg blocks — optimized for Google and mobile users."
          primaryCtaLabel="Get a WordPress quote"
          whatsappMessage="Hi JUNXION, I'd like a quote for a WordPress website."
          bottomStage={<WordpressHeroStage />}
        />

        <ServiceSubNichesSection
          eyebrow="Sub-Niches"
          heading="Sub-Niches & Use Cases"
          subtext="Built to stay easy to edit as your business grows."
          items={SUB_NICHES}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Standards"
          heading="Our WordPress Difference"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="Next Steps"
          heading="The Handover Process"
          steps={STEPS}
        />

        <ServiceFaqSection heading="WordPress FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Ready to launch your"
          italicWord="editable website?"
          subtext="Tell us how many pages you need and receive a clear fixed written quote within 24 hours."
          whatsappMessage="Hi JUNXION, I want to start a WordPress website project."
        />
      </main>
    </>
  );
}
