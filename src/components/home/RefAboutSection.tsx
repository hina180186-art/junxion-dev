import { motion } from 'framer-motion';
import { AnimatedCounter, JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';
import { SITE_CONFIG } from '../../config/site';

const PROMISES = [
  { figure: '24h', label: 'Reply in 24 hours' },
  { figure: 'Fixed', label: 'Written quote before we start' },
  { figure: '100%', label: 'Full code, domain & account ownership' },
] as const;

export function RefAboutSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about-junxion"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-warmCanvas py-16 text-ink sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Real Mr. Mohid Portrait + Top-Left Studio Pill + Bottom-Right 24h Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 48, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: JUNXION_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:mx-0 lg:max-w-[420px]">
              <div className="relative overflow-hidden rounded-[28px] border border-borderNeutral bg-ink shadow-[0_26px_64px_-24px_rgba(20,21,18,0.32)]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                    sizes="(max-width: 1023px) 90vw, 420px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                    sizes="(max-width: 1023px) 90vw, 420px"
                  />
                  <img
                    src="/images/director-mohid-960.webp"
                    alt="Mohid, Creative and Technical Director at JUNXION Digital Studio"
                    width={960}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </picture>

                {/* Top-left dark glass pill */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/80 px-3.5 py-1.5 backdrop-blur-xl">
                  <span
                    className="h-2 w-2 rounded-full bg-electricLime"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-pureWhite">
                    Studio · Gujranwala
                  </span>
                </div>
              </div>

              {/* Bottom-right overlapping dark glass card with lime border */}
              <div className="relative z-10 -mt-10 ml-auto mr-3 w-fit rounded-2xl border border-electricLime/70 bg-ink/95 px-5 py-3.5 text-pureWhite shadow-[0_18px_40px_-12px_rgba(20,21,18,0.55)] backdrop-blur-xl sm:absolute sm:-bottom-5 sm:-right-4 sm:m-0">
                <p className="font-display text-xl font-bold leading-none text-electricLime sm:text-2xl">
                  Direct Line
                </p>
                <p className="mt-1.5 text-xs font-medium text-pureWhite/85 whitespace-nowrap">
                  Led personally by Mohid
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Grounded Introduction + Hairline-Divided 3-Column Promise Strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.1, ease: JUNXION_EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — About JUNXION
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.95rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              A real person to talk to. Promises in writing.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
              JUNXION is led by {SITE_CONFIG.directorName}, Creative &amp; Technical Director in
              Gujranwala, Pakistan. We work directly with shops, clinics, gyms, restaurants, and
              growing brands — explaining every choice in plain English, locking the scope in
              writing upfront, and handing over every file and login when we launch.
            </p>

            {/* Hairline-divided 3-column promise strip */}
            <div className="mt-9 grid grid-cols-1 border-t border-borderNeutral pt-7 sm:grid-cols-3">
              {PROMISES.map((item, idx) => (
                <div
                  key={item.figure}
                  className={`py-4 sm:py-0 ${
                    idx > 0
                      ? 'border-t border-borderNeutral sm:border-l sm:border-t-0 sm:pl-6'
                      : 'sm:pr-6'
                  }`}
                >
                  <p className="font-display text-3xl font-bold tracking-[-0.03em] text-ink tabular-nums sm:text-4xl">
                    {item.figure === '24h' ? (
                      <AnimatedCounter to={24} suffix="h" />
                    ) : item.figure === '100%' ? (
                      <AnimatedCounter to={100} suffix="%" />
                    ) : (
                      item.figure
                    )}
                  </p>
                  <p className="mt-1.5 max-w-[20ch] text-sm leading-snug text-ink/75">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
