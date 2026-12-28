import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter, JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';
import { SITE_CONFIG } from '../../config/site';

const TEAM_AVATARS = [
  { name: 'Mehmad', role: 'SEO Specialist', src: '/images/team/mehmad.png' },
  { name: 'Mahroo', role: 'Local SEO & Maps', src: '/images/team/mahroo.png' },
  { name: 'Meerab', role: 'Brand & AI UGC', src: '/images/team/meerab.png' },
] as const;

const PROMISES = [
  { value: 4, pad: 2, suffix: '', label: 'In-house specialists' },
  { value: 24, pad: 0, suffix: 'h', label: 'Direct reply time' },
  { value: 100, pad: 0, suffix: '%', label: 'Code & login ownership' },
] as const;

export function RefAboutSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about-junxion"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-warmCanvas py-14 text-ink sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Cropped Founder Portrait (hides old red-slashed wall logo) + 3 Specialist Avatars */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0.96, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: JUNXION_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[380px] overflow-hidden rounded-[24px] border border-ink/15 bg-ink shadow-[0_24px_56px_-22px_rgba(20,21,18,0.32)] lg:mx-0">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#191a16]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                    sizes="(max-width: 1023px) 90vw, 380px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                    sizes="(max-width: 1023px) 90vw, 380px"
                  />
                  <img
                    src="/images/director-mohid-960.webp"
                    alt={`${SITE_CONFIG.directorName} — ${SITE_CONFIG.directorTitle}`}
                    width={960}
                    height={1304}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full origin-[32%_16%] scale-[1.35] object-cover object-[38%_14%]"
                  />
                </picture>
                {/* Right-side dark backdrop fade cleanly eliminates old wall signage */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-ink/85"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 text-pureWhite">
                  <p className="font-display text-base font-bold leading-tight">
                    {SITE_CONFIG.directorName}
                  </p>
                  <p className="text-[11px] text-electricLime/90">{SITE_CONFIG.directorTitle}</p>
                </div>
              </div>

              {/* Tight 3-specialist row directly below Mohid */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#181915] p-3">
                {TEAM_AVATARS.map((m) => (
                  <div key={m.name} className="flex flex-col items-center px-1.5 text-center">
                    <img
                      src={m.src}
                      alt={`${m.name} — ${m.role}`}
                      width={895}
                      height={1120}
                      loading="lazy"
                      decoding="async"
                      className="h-11 w-11 rounded-full border border-white/15 object-cover object-top"
                    />
                    <p className="mt-1.5 font-display text-xs font-bold text-pureWhite">{m.name}</p>
                    <p className="text-[10px] leading-tight text-pureWhite/55">{m.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Tight 4-Person In-House Intro + Animated Metrics */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0.96, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: reducedMotion ? 0 : 0.45, delay: 0.06, ease: JUNXION_EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
              — The Studio
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display font-bold tracking-[-0.03em] text-ink"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)', lineHeight: 1.08 }}
            >
              Four specialists. Zero outsourcing.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/78 sm:text-base">
              Led by <strong className="text-ink">{SITE_CONFIG.directorName}</strong> (
              {SITE_CONFIG.directorTitle}) alongside dedicated specialists in SEO, Google Maps, and
              brand creatives. Every site, ranking plan, and ad script is built directly under one
              roof in Gujranwala — never passed to random freelancers.
            </p>

            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-borderNeutral py-5">
              {PROMISES.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                    <AnimatedCounter to={item.value} pad={item.pad} suffix={item.suffix} />
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ink/70">{item.label}</p>
                </div>
              ))}
            </div>

            <Link
              to="/studio"
              className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite"
            >
              <span>Meet the 4-person team</span>
              <ArrowRight className="h-4 w-4 text-electricLime" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
