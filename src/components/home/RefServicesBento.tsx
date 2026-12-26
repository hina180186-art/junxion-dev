import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';

interface ServiceBentoItem {
  num: string;
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
  tags: string[];
  to: string;
  spanClass: string;
  wide?: boolean;
}

const SERVICES_BENTO: ServiceBentoItem[] = [
  {
    num: '01',
    title: 'Custom Coded Websites',
    description:
      'Fast, tailored websites built from scratch for speed, mobile clarity, and Google visibility.',
    iconSrc: '/images/3d/service-custom-code.png',
    iconAlt: '3D glass browser window icon representing custom coded websites',
    tags: ['Custom Code', 'Mobile-First', 'SEO Ready'],
    to: '/services#build',
    spanClass: 'md:col-span-1 lg:col-span-3',
    wide: true,
  },
  {
    num: '02',
    title: 'WordPress Websites',
    description:
      'Clean, easy-to-manage business websites you can update anytime without touching code.',
    iconSrc: '/images/3d/service-wordpress.png',
    iconAlt: '3D glass layout grid icon representing WordPress websites',
    tags: ['WordPress', 'Easy Edits', 'Fast Load'],
    to: '/services#build',
    spanClass: 'md:col-span-1 lg:col-span-3',
    wide: true,
  },
  {
    num: '03',
    title: 'Shopify Stores',
    description:
      'High-converting online stores with smooth checkout, product catalog, and WhatsApp order support.',
    iconSrc: '/images/3d/service-shopify.png',
    iconAlt: '3D smoked glass shopping bag icon representing Shopify stores',
    tags: ['Shopify', 'Cart & Checkout', 'COD & Online'],
    to: '/services#build',
    spanClass: 'md:col-span-1 lg:col-span-2',
  },
  {
    num: '04',
    title: 'AI UGC Video Ads',
    description:
      'Scroll-stopping short-form video ads crafted for Instagram Reels, TikTok, and Meta campaigns.',
    iconSrc: '/images/3d/service-ai-ugc.png',
    iconAlt: '3D glass play button icon representing AI UGC video ads',
    tags: ['Reels & TikTok', 'Ad Creatives', 'Hook-First'],
    to: '/services#grow',
    spanClass: 'md:col-span-1 lg:col-span-2',
  },
  {
    num: '05',
    title: 'Branding, Logo & Social Media Posts',
    description:
      'Distinctive logos, brand identity kits, and cohesive social media post templates.',
    iconSrc: '/images/3d/service-branding.png',
    iconAlt: '3D geometric modular cube icon representing branding, logo design, and social posts',
    tags: ['Logo Design', 'Brand Kit', 'Social Posts'],
    to: '/services#brand',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
];

export function RefServicesBento() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="services-bento"
      aria-labelledby="services-bento-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — Services
            </p>
            <h2
              id="services-bento-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.95rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Built to bring you customers.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink/72 sm:text-base lg:text-right">
            Five focused services built to get you found on Google, look sharp on mobile, and turn visitors into WhatsApp inquiries.
          </p>
        </div>

        {/* Exact 5-Card Dark-Obsidian Bento Grid (Row 1: 2 wide, Row 2: 3 equal — zero empty slots) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {SERVICES_BENTO.map((service) => (
            <motion.div
              key={service.num}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={service.spanClass}
            >
              <Link
                to={service.to}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-ink p-6 text-pureWhite shadow-[0_18px_46px_-22px_rgba(20,21,18,0.45)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#D7F36A]/70 hover:border-[#D7F36A]/70 hover:shadow-[0_0_32px_rgba(215,243,106,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas sm:rounded-[28px] ${
                  service.wide ? 'min-h-[260px] lg:min-h-[280px] lg:p-7' : 'min-h-[280px] lg:min-h-[300px]'
                }`}
              >
                {/* Soft electric-lime hover aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-electricLime/20 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Top row: index number + arrow circle (turns solid #D7F36A on hover) */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold tracking-[0.14em] text-pureWhite/55 tabular-nums transition-colors group-hover:text-electricLime">
                    {service.num}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-pureWhite/80 transition-[background-color,color,border-color,transform] duration-300 group-hover:scale-105 group-hover:border-electricLime group-hover:bg-electricLime group-hover:text-ink"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                </div>

                {/* Body: Wide layout places 3D icon right; narrow layout floats 3D icon crisp above copy */}
                {service.wide ? (
                  <div className="relative z-10 mt-4 flex flex-col-reverse gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-pureWhite sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="max-w-md text-sm leading-relaxed text-pureWhite/72">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-pureWhite/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative flex h-32 w-32 shrink-0 items-center justify-center self-center lg:h-40 lg:w-40">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full bg-electricLime/25 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <img
                        src={service.iconSrc}
                        alt={service.iconAlt}
                        width={1024}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        className="relative h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 mt-2 flex flex-1 flex-col justify-between gap-4">
                    <div className="relative mx-auto flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full bg-electricLime/25 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <img
                        src={service.iconSrc}
                        alt={service.iconAlt}
                        width={1024}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        className="relative h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-pureWhite sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-pureWhite/72">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-pureWhite/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
