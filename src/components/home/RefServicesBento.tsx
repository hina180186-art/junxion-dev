import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { SpotlightCard } from '../MotionPrimitives';

interface ServiceBentoItem {
  num: string;
  title: string;
  timeline: string;
  description: string;
  iconSrc?: string;
  iconAlt?: string;
  isSeoIcon?: boolean;
  tags: string[];
  to: string;
}

const SERVICES_BENTO: ServiceBentoItem[] = [
  {
    num: '01',
    title: 'Custom-Coded Websites',
    timeline: 'Typical: 1–3 weeks',
    description:
      'Ultra-fast React & TypeScript sites built from scratch for clinics, local brands, and startups.',
    iconSrc: '/images/3d/service-custom-code.webp',
    iconAlt: 'Custom coded website illustration',
    tags: ['Custom Code', 'Mobile-First', 'SEO Ready'],
    to: '/services/custom-websites',
  },
  {
    num: '02',
    title: 'WordPress Websites',
    timeline: 'Typical: 7–12 days',
    description:
      'Clean, easy-to-edit business websites built with lightweight blocks and WooCommerce support.',
    iconSrc: '/images/3d/service-wordpress.webp',
    iconAlt: 'WordPress website illustration',
    tags: ['WordPress', 'Easy Edits', 'Fast Load'],
    to: '/services/wordpress-websites',
  },
  {
    num: '03',
    title: 'Shopify Stores',
    timeline: 'Typical: 1–2 weeks',
    description:
      'Mobile-first online stores with smooth checkout, COD optimization, and WhatsApp order alerts.',
    iconSrc: '/images/3d/service-shopify.webp',
    iconAlt: 'Shopify store illustration',
    tags: ['Shopify', 'COD Ready', 'WhatsApp Alerts'],
    to: '/services/shopify-stores',
  },
  {
    num: '04',
    title: 'SEO & Google Growth',
    timeline: 'Typical: 2–4 weeks setup',
    description:
      'Local SEO, Google Maps 3-Pack setup, and technical foundations that put you ahead on search.',
    isSeoIcon: true,
    tags: ['Local SEO', 'Google Maps', 'Technical'],
    to: '/services/seo-google-growth',
  },
  {
    num: '05',
    title: 'AI UGC Video Ads',
    timeline: 'Typical: 3–5 days',
    description:
      'Scroll-stopping vertical ads for TikTok, Instagram Reels, and Meta scripted to turn views into chats.',
    iconSrc: '/images/3d/service-ai-ugc.webp',
    iconAlt: 'AI UGC video ads illustration',
    tags: ['Reels & TikTok', 'Hook-First', 'Ad Ready'],
    to: '/services/ai-ugc-ads',
  },
  {
    num: '06',
    title: 'Branding, Logo & Social',
    timeline: 'Typical: 5–7 days',
    description:
      'Distinctive logos, complete brand identity kits, and social post templates ready for web and print.',
    iconSrc: '/images/3d/service-branding.webp',
    iconAlt: 'Branding and logo illustration',
    tags: ['Logo Design', 'Brand Kit', 'Social Posts'],
    to: '/services/branding-logo',
  },
];

export function RefServicesBento() {
  return (
    <section
      id="services-bento"
      aria-labelledby="services-bento-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-warmCanvas py-14 text-ink sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — Services
            </p>
            <h2
              id="services-bento-heading"
              className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)', lineHeight: 1.08 }}
            >
              6 focused services built to bring customers.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-ink/20 bg-pureWhite px-5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-pureWhite"
          >
            <span>Compare all 6 services</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Balanced 2×3 Grid — all 6 real services, compressed WebP icons (<15 KB each) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SERVICES_BENTO.map((service, idx) => (
            <SpotlightCard
              key={service.num}
              delay={idx * 0.05}
              className="rounded-[22px] border border-white/10 bg-ink text-pureWhite shadow-[0_18px_42px_-22px_rgba(20,21,18,0.45)] hover:border-[#D7F36A]/75"
            >
              <Link
                to={service.to}
                className="group relative flex h-full flex-col justify-between p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-pureWhite/55 group-hover:text-electricLime">
                      {service.num}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-pureWhite/65">
                      {service.timeline}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-pureWhite/80 transition-colors group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </div>

                <div className="my-4 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] p-2">
                    {service.isSeoIcon ? (
                      <Search className="h-7 w-7 text-electricLime" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <img
                        src={service.iconSrc}
                        alt={service.iconAlt ?? service.title}
                        width={320}
                        height={320}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-pureWhite group-hover:text-electricLime sm:text-xl">
                    {service.title}
                  </h3>
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-pureWhite/70">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-pureWhite/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
