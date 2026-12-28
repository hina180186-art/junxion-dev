import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Clock3,
  FileCheck2,
  Home as HomeIcon,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Signal,
  User,
  Wifi,
} from 'lucide-react';
import { ElasticAnchor } from '../ui/ElasticButton';
import { HeroLineRise, JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';
import { getWhatsappUrl } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

const RIBBON_ITEMS = [
  'Custom Coded Websites',
  'WordPress Websites',
  'Shopify Stores',
  'AI UGC Video Ads',
  'Branding & Logo',
  'Social Media Posts',
] as const;

const PROMISE_PILLS = [
  { label: 'Reply in 24h', icon: Clock3 },
  { label: 'Fixed Written Price', icon: FileCheck2 },
  { label: '100% Ownership', icon: ShieldCheck },
] as const;

function OpenForProjectsStamp() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[78px] w-[78px] items-center justify-center rounded-full bg-electricLime text-ink shadow-[0_12px_32px_-6px_rgba(215,243,106,0.5)] sm:h-[88px] sm:w-[88px]"
    >
      <svg viewBox="0 0 100 100" className="animate-spin-stamp h-full w-full p-1">
        <defs>
          <path
            id="openStampPath"
            d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="#141512"
          fontSize="8.2"
          fontWeight="700"
          letterSpacing="0.8"
          fontFamily="monospace"
        >
          <textPath href="#openStampPath" startOffset="0%" textLength="222" lengthAdjust="spacing">
            OPEN FOR PROJECTS • OPEN FOR PROJECTS •
          </textPath>
        </text>
      </svg>
      <span className="absolute flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 bg-pureWhite/45">
        <ArrowUpRight className="h-4 w-4 text-ink" strokeWidth={2.4} />
      </span>
    </div>
  );
}

export function RefHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [2, -2.5]);

  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, we would like to discuss a website or WhatsApp flow.') ??
    '/contact';

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex flex-col justify-between overflow-x-clip bg-ink text-pureWhite pt-[74px] lg:pt-[76px] lg:min-h-[100svh]"
    >
      {/* Subtle architectural dark grid + soft emerald-lime studio glow */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[18%] h-[460px] w-[460px] rounded-full bg-electricLime/[0.12] blur-[120px]"
      />

      {/* Coordinates tucked cleanly into top-right corner of Hero container */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden w-full max-w-7xl justify-end px-8 pt-2 lg:flex"
      >
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/35">
          32°09&apos;N · 74°11&apos;E
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-6 pt-5 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-6 lg:pt-2">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: JUNXION_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 backdrop-blur-xl"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.9)]"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-pureWhite/90">
              Web Design &amp; Automation · Gujranwala
            </span>
          </motion.div>

          <h1
            id="hero-heading"
            className="mt-5 font-display font-bold tracking-[-0.035em] text-pureWhite leading-[1.03]"
            style={{ fontSize: 'clamp(2.35rem, 5vw, 4.3rem)' }}
          >
            <HeroLineRise delay={0.04}>Customers find you.</HeroLineRise>
            <HeroLineRise delay={0.12}>
              Then they{' '}
              <span className="font-serif font-normal italic tracking-[-0.015em] text-electricLime underline decoration-electricLime/70 decoration-2 underline-offset-[6px]">
                message you.
              </span>
            </HeroLineRise>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.22, ease: JUNXION_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-pureWhite/78 sm:text-lg"
          >
            Fast, clear websites and WhatsApp flows built for shops, clinics, gyms, and restaurants.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.32, ease: JUNXION_EASE }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <ElasticAnchor
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              tone="lime"
              size="lg"
              className="btn-shine-sweep w-full transition-transform hover:scale-[1.03] active:scale-[0.95] sm:w-auto"
              onClick={() => trackEvent('cta_whatsapp', { location: 'hero_primary' })}
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            </ElasticAnchor>

            <ElasticAnchor
              href="#services-bento"
              tone="glass-dark"
              size="lg"
              className="w-full transition-transform hover:scale-[1.03] active:scale-[0.95] sm:w-auto"
            >
              <span>See our services</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </ElasticAnchor>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Realistic Dark-Titanium iPhone + Luminous Halo + Clean Side Stack */}
        <div className="relative flex flex-col items-center lg:col-span-6 lg:flex-row lg:items-center lg:justify-center lg:gap-7">
          <div className="relative flex w-full max-w-[320px] items-center justify-center py-6 lg:w-auto lg:max-w-none lg:py-4">
            {/* Soft layered luminous studio halo + thin translucent glass ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[380px] w-[340px] rounded-full blur-2xl sm:h-[460px] sm:w-[390px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(215, 243, 106, 0.22) 0%, rgba(215, 243, 106, 0.06) 48%, rgba(20, 21, 18, 0) 74%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[360px] w-[360px] rounded-full border border-electricLime/25 shadow-[0_0_40px_rgba(215,243,106,0.12)] sm:h-[430px] sm:w-[430px]"
            />

            {/* Rotating circular stamp positioned cleanly clear of phone top-right corner */}
            <div className="absolute -right-5 -top-3 z-30 sm:-right-11 sm:-top-3 lg:-right-14 lg:-top-4">
              <OpenForProjectsStamp />
            </div>

            {/* Subtle Example pill pinned top-left outside phone bezel */}
            <span className="absolute -left-6 top-3 z-30 rounded-full border border-white/15 bg-ink/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pureWhite/80 backdrop-blur-md sm:-left-12">
              Example
            </span>

            {/* Outer wrapper drives scroll parallax (-40px -> +40px); inner wrapper drives infinite float */}
            <motion.div
              style={reducedMotion ? undefined : { y: phoneY, rotate: phoneRotate }}
              className="relative z-20"
            >
            {/* Realistic Tall 3D Dark-Titanium Smartphone Showcase (~19.5:9 authentic proportion) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 30 }}
              animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: [0, -10, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : {
                      opacity: { duration: 0.7, ease: JUNXION_EASE },
                      scale: { duration: 0.75, ease: JUNXION_EASE },
                      y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              style={{ transform: 'perspective(1200px) rotateY(-6deg) rotateX(1.5deg)' }}
              className="relative h-[524px] w-[254px] rounded-[46px] bg-gradient-to-b from-zinc-400/90 via-zinc-700 to-zinc-500/85 p-[2px] shadow-[14px_28px_68px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,255,255,0.35)] sm:h-[558px] sm:w-[270px]"
            >
              {/* Physical titanium side buttons — Left (Action + Volume Up/Down) */}
              <span
                aria-hidden="true"
                className="absolute -left-[3px] top-[98px] h-6 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[3px] top-[142px] h-11 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[3px] top-[198px] h-11 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
              />
              {/* Physical titanium side button — Right (Power) */}
              <span
                aria-hidden="true"
                className="absolute -right-[3px] top-[160px] h-16 w-[3px] rounded-r-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
              />

              {/* Dark inner titanium bezel ring + OLED display */}
              <div className="h-full w-full rounded-[44px] bg-[#050505] p-[5px] ring-1 ring-inset ring-white/10">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[39px] bg-[#0e0f0d] text-pureWhite">
                  {/* iOS Status Bar + Dynamic Island */}
                  <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-3 text-[10px] font-semibold text-pureWhite/90">
                    <span className="tabular-nums">9:41</span>
                    <span
                      aria-hidden="true"
                      className="h-[19px] w-[74px] rounded-full bg-black ring-1 ring-white/10"
                    />
                    <span className="flex items-center gap-1 text-pureWhite/85" aria-hidden="true">
                      <Signal className="h-3 w-3" strokeWidth={2.2} />
                      <Wifi className="h-3 w-3" strokeWidth={2.2} />
                      <BatteryCharging className="h-3.5 w-3.5 text-electricLime" strokeWidth={2} />
                    </span>
                  </div>

                  {/* Rich Realistic Tall Mini-Storefront UI */}
                  <div className="flex flex-1 flex-col justify-between gap-2.5 px-3.5 pb-2 pt-1">
                    <div className="space-y-2.5">
                      {/* Top shop header */}
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
                        <span className="font-display text-xs font-bold tracking-tight text-pureWhite">
                          Atelier Store
                        </span>
                        <div className="flex items-center gap-2 text-pureWhite/70" aria-hidden="true">
                          <Search className="h-3.5 w-3.5" />
                          <span className="relative">
                            <ShoppingBag className="h-3.5 w-3.5 text-electricLime" />
                            <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-electricLime text-[7px] font-bold text-ink">
                              2
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Category chips row */}
                      <div className="flex items-center gap-1.5 overflow-hidden text-[9px] font-semibold" aria-hidden="true">
                        {['All', 'Watches', 'Leather', 'Gifts'].map((cat, idx) => (
                          <span
                            key={cat}
                            className={`rounded-full px-2.5 py-1 whitespace-nowrap ${
                              idx === 0
                                ? 'bg-electricLime text-ink'
                                : 'border border-white/10 bg-white/[0.04] text-pureWhite/65'
                            }`}
                          >
                            {cat}
                          </span>
                        ))}
                      </div>

                      {/* Product hero card */}
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#23261F] via-[#151713] to-[#0D0E0B] p-3">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-electricLime/20 blur-2xl"
                        />
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block rounded-full bg-white/[0.08] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-electricLime">
                              New Arrival
                            </span>
                            <p className="mt-2 font-display text-sm font-bold leading-snug text-warmCanvas">
                              Minimal Chronograph
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] font-semibold text-warmCanvas/85 tabular-nums">
                              Rs. 14,500
                            </p>
                          </div>
                          {/* Minimal stylized watch dial visual */}
                          <div
                            aria-hidden="true"
                            className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-zinc-800 to-black shadow-inner"
                          >
                            <span className="h-10 w-10 rounded-full border border-electricLime/35 bg-[#121410]" />
                            <span className="absolute h-4 w-[1.5px] -translate-y-1.5 rotate-[32deg] rounded-full bg-electricLime" />
                            <span className="absolute h-3 w-[1.5px] translate-x-1 rotate-[110deg] rounded-full bg-warmCanvas/80" />
                            <span className="absolute h-1.5 w-1.5 rounded-full bg-electricLime" />
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-electricLime px-3 py-1.5 text-[10px] font-bold text-ink">
                            Add to Cart
                          </span>
                          <span className="font-mono text-[9px] text-pureWhite/55">In stock</span>
                        </div>
                      </div>

                      {/* 2-Column Mini Product Grid */}
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { name: 'Leather Strap', price: 'Rs. 4,200' },
                          { name: 'Matte Box Set', price: 'Rs. 2,800' },
                        ].map((item, i) => (
                          <div
                            key={item.name}
                            className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-2"
                          >
                            <div
                              className={`h-[72px] rounded-lg sm:h-[78px] ${
                                i === 0
                                  ? 'bg-gradient-to-br from-zinc-700/75 via-zinc-800/80 to-zinc-950'
                                  : 'bg-gradient-to-br from-electricLime/25 via-[#22281D] to-zinc-950'
                              }`}
                            />
                            <p className="mt-2 truncate text-[10px] font-semibold text-pureWhite/90">
                              {item.name}
                            </p>
                            <p className="font-mono text-[9px] text-pureWhite/55 tabular-nums">
                              {item.price}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Slim delivery / COD trust bar */}
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 text-[9px] text-pureWhite/65"
                    >
                      <span>Free Delivery</span>
                      <span className="h-1 w-1 rounded-full bg-electricLime" />
                      <span>Cash on Delivery</span>
                    </div>
                  </div>

                  {/* Bottom App Tab Bar */}
                  <div className="shrink-0">
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-around border-t border-white/[0.08] bg-[#131411] px-3 py-2.5 text-pureWhite/50"
                    >
                      <HomeIcon className="h-3.5 w-3.5 text-electricLime" />
                      <Search className="h-3.5 w-3.5" />
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <User className="h-3.5 w-3.5" />
                    </div>

                    {/* Home indicator */}
                    <div className="flex justify-center bg-[#131411] pb-2">
                      <span className="h-1 w-24 rounded-full bg-white/30" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Subtle glass reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-10 h-64 w-32 rotate-[24deg] bg-gradient-to-b from-white/[0.11] to-transparent"
                  />
                </div>
              </div>

              {/* Realistic Frosted-Glass WhatsApp Toast positioned cleanly over lower-left edge */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
                transition={
                  reducedMotion
                    ? undefined
                    : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                }
                className="absolute -left-5 bottom-12 z-30 flex w-auto max-w-[276px] items-center gap-2.5 rounded-2xl border border-electricLime/45 bg-[#161C14]/92 px-3 py-2.5 backdrop-blur-xl shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] sm:-left-14"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <MessageCircle className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="whitespace-nowrap text-[10px] font-bold text-pureWhite">
                    WhatsApp · Order #1042 confirmed
                  </p>
                  <p className="text-[9px] text-electricLime">Reply sent</p>
                </div>
              </motion.div>
            </motion.div>
            </motion.div>
          </div>

          {/* 3 Promise Pills stacked cleanly in a vertical column to the right (ZERO overlap) */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 lg:mt-0 lg:flex-col lg:items-start lg:gap-2.5">
            {PROMISE_PILLS.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-pureWhite/90 backdrop-blur-xl shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)] whitespace-nowrap"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-electricLime" strokeWidth={2} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slimmer Crossed Tilted Electric-Lime Marquee Ribbon with generous mt-10 breathing room */}
      <div
        aria-label="Services marquee"
        className="relative z-20 mt-6 w-full overflow-hidden py-4 select-none sm:py-5 lg:mt-4"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 rotate-[2deg] border-y border-white/10 bg-[#23251F]/75 py-2 opacity-65"
        >
          <div className="animate-lime-marquee-reverse flex items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
                {RIBBON_ITEMS.map((item) => (
                  <span
                    key={`bg-${dup}-${item}`}
                    className="whitespace-nowrap font-display text-xs font-semibold uppercase tracking-wider text-pureWhite/45"
                  >
                    {item} <span className="ml-6 text-electricLime/40">•</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="lime-marquee-wrap relative inset-x-[-6%] w-[112%] -rotate-[1.8deg] border-y border-ink/25 bg-electricLime py-2.5 shadow-[0_12px_32px_-12px_rgba(215,243,106,0.35)]">
          <div className="animate-lime-marquee flex items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
              >
                {RIBBON_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex shrink-0 items-center gap-6 whitespace-nowrap font-display text-xs font-bold uppercase tracking-wider text-ink sm:gap-8"
                  >
                    <span>{item}</span>
                    <span aria-hidden="true" className="text-ink/60">
                      •
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
