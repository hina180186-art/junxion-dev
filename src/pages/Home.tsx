import { type MouseEvent as ReactMouseEvent, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, FileCheck2, ShieldCheck, UserCheck, ArrowUpRight } from 'lucide-react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import {
  JUNXION_EASE,
  Reveal,
  RevealItem,
  useDesktopFinePointer,
  useIsDesktop,
  useReducedMotion,
} from '../components/MotionPrimitives';
import { HeroShowcaseLazy } from '../components/home/HeroShowcaseLazy';
import { ServicesPillarBand } from '../components/home/ServicesPillarBand';
import { SelectedWorkSection } from '../components/home/SelectedWorkSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ComparisonSection } from '../components/home/ComparisonSection';
import { IncludedSection } from '../components/home/IncludedSection';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { FaqSection } from '../components/home/FaqSection';
import { FinalCtaBand } from '../components/home/FinalCtaBand';
import { buildFaqPageSchema } from '../data/faqs';
import { trackEvent } from '../lib/analytics';

const TRUST_STRIP_ITEMS = [
  { label: 'Reply within 24h', icon: Clock },
  { label: 'Fixed quote first', icon: FileCheck2 },
  { label: '100% code ownership', icon: ShieldCheck },
  { label: 'Direct leadership, call to launch', icon: UserCheck },
];

const LEADERSHIP_CHIPS = [
  'Strategy & Direction',
  'Full-Stack Engineering',
  'Quality Control',
];

export function Home() {
  const faqJsonLd = useMemo(() => buildFaqPageSchema(), []);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const finePointer = useDesktopFinePointer();

  // Hero pointer radial glow (updated in requestAnimationFrame via CSS variables; desktop fine-pointer only)
  const heroRef = useRef<HTMLElement>(null);
  const pointerTargetRef = useRef({ x: 65, y: 45 });
  const pointerCurrentRef = useRef({ x: 65, y: 45 });
  const rafGlowRef = useRef(0);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    if (!finePointer || reducedMotion) {
      heroEl.style.setProperty('--hero-glow-opacity', '0');
      return;
    }

    let active = true;
    const tick = () => {
      if (!active || !heroRef.current) return;
      const dx = pointerTargetRef.current.x - pointerCurrentRef.current.x;
      const dy = pointerTargetRef.current.y - pointerCurrentRef.current.y;
      pointerCurrentRef.current.x += dx * 0.1;
      pointerCurrentRef.current.y += dy * 0.1;
      heroRef.current.style.setProperty('--hero-glow-x', `${pointerCurrentRef.current.x.toFixed(2)}%`);
      heroRef.current.style.setProperty('--hero-glow-y', `${pointerCurrentRef.current.y.toFixed(2)}%`);
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafGlowRef.current = requestAnimationFrame(tick);
      } else {
        rafGlowRef.current = 0;
      }
    };

    heroEl.style.setProperty('--hero-glow-x', '65%');
    heroEl.style.setProperty('--hero-glow-y', '45%');
    heroEl.style.setProperty('--hero-glow-opacity', '1');

    return () => {
      active = false;
      if (rafGlowRef.current) cancelAnimationFrame(rafGlowRef.current);
    };
  }, [finePointer, reducedMotion]);

  const handleHeroMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (!finePointer || reducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTargetRef.current.x = ((e.clientX - rect.left) / rect.width) * 100;
    pointerTargetRef.current.y = ((e.clientY - rect.top) / rect.height) * 100;
    if (!rafGlowRef.current) {
      rafGlowRef.current = requestAnimationFrame(function step() {
        if (!heroRef.current) return;
        const dx = pointerTargetRef.current.x - pointerCurrentRef.current.x;
        const dy = pointerTargetRef.current.y - pointerCurrentRef.current.y;
        pointerCurrentRef.current.x += dx * 0.12;
        pointerCurrentRef.current.y += dy * 0.12;
        heroRef.current.style.setProperty('--hero-glow-x', `${pointerCurrentRef.current.x.toFixed(2)}%`);
        heroRef.current.style.setProperty('--hero-glow-y', `${pointerCurrentRef.current.y.toFixed(2)}%`);
        if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
          rafGlowRef.current = requestAnimationFrame(step);
        } else {
          rafGlowRef.current = 0;
        }
      });
    }
  };

  // Subtle +/-12px portrait parallax on desktop only (off on mobile & reduced motion)
  const leadershipPortraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: portraitScroll } = useScroll({
    target: leadershipPortraitRef,
    offset: ['start end', 'end start'],
  });
  const portraitParallaxY = useTransform(portraitScroll, [0, 1], [-12, 12]);
  const enablePortraitParallax = isDesktop && !reducedMotion;

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title={DEFAULT_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />

      {/* 1. HERO (5 cols left copy, 7 cols idle-deferred R3F 3D device showcase right) */}
      <section
        id="hero-section"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        aria-labelledby="hero-heading"
        className="bg-architectural-grid relative overflow-x-clip pb-12 pt-10 md:pb-16 md:pt-14"
      >
        {/* Subtle fine-pointer damped radial lime aura */}
        {finePointer && !reducedMotion && (
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(560px circle at var(--hero-glow-x, 65%) var(--hero-glow-y, 45%), rgba(215, 243, 106, 0.22), transparent 68%)',
              opacity: 'var(--hero-glow-opacity, 1)',
            }}
            className="pointer-events-none absolute inset-0"
          />
        )}

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy (5 Cols — H1 paints at opacity:1 as LCP element) */}
            <div className="lg:col-span-5">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0.94, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: JUNXION_EASE }}
                className="flex items-center gap-2.5"
              >
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <p className="font-mono text-xs font-medium uppercase tracking-technical text-softGraphite">
                  DESIGN &amp; DEVELOPMENT STUDIO · GUJRANWALA
                </p>
              </motion.div>

              <h1 id="hero-heading" className="font-display-hero mt-4 font-bold text-ink">
                <span className="block overflow-hidden pt-0.5 pb-1 -mb-1">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: '36%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: reducedMotion ? 0 : 0.48, ease: JUNXION_EASE }}
                  >
                    Websites and
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-0.5 pb-1 -mb-1">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: '36%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.48,
                      delay: reducedMotion ? 0 : 0.08,
                      ease: JUNXION_EASE,
                    }}
                  >
                    systems that turn
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-1 pb-2 -mb-2">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: '36%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.48,
                      delay: reducedMotion ? 0 : 0.16,
                      ease: JUNXION_EASE,
                    }}
                  >
                    visitors into{' '}
                    <span className="relative inline-block font-serif font-normal italic">
                      <span>customers.</span>
                      <motion.span
                        aria-hidden="true"
                        initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.45,
                          delay: reducedMotion ? 0 : 0.56,
                          ease: JUNXION_EASE,
                        }}
                        className="absolute bottom-1 left-0 right-0 h-[4px] origin-left rounded-full bg-electricLime"
                      />
                    </span>
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={reducedMotion ? false : { opacity: 0.92, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : 0.24,
                  ease: JUNXION_EASE,
                }}
                className="font-body-fluid mt-5 max-w-lg text-softGraphite"
              >
                Custom-coded websites for clinics, gyms, restaurants and growing brands. Fixed
                quote first. WhatsApp reply within 24 hours.
              </motion.p>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0.92, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : 0.32,
                  ease: JUNXION_EASE,
                }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'hero' })}
                  className="btn-shine-sweep group inline-flex min-h-[50px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-ink bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/services"
                  className="group inline-flex min-h-[50px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </div>

            {/* Right R3F Procedural 3D Device Showcase (7 Cols) */}
            <div className="lg:col-span-7">
              <HeroShowcaseLazy />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section aria-label="Studio guarantees" className="border-y border-borderNeutral bg-pureWhite">
        <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
          <Reveal staggerChildren={0.05} y={8}>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {TRUST_STRIP_ITEMS.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <RevealItem className="flex items-center gap-3 text-sm font-semibold text-ink sm:text-[15px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                      <Icon className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </RevealItem>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. SERVICES (Dark Band + Rounded Top + Spotlight Cards + Hover/Focus Micro-Visuals) */}
      <ServicesPillarBand />

      {/* 4. SELECTED WORK (Shown only when HIDE_WORK_UNTIL_FIRST_PROJECT is false or live projects exist) */}
      <SelectedWorkSection />

      {/* 5. TESTIMONIALS (Hidden automatically until real testimonials exist) */}
      <TestimonialsSection />

      {/* 6. WHY JUNXION (Merged Comparison + Clear Standards) */}
      <ComparisonSection />

      {/* 7. INCLUDED IN EVERY PROJECT (Distinct Gridded White Surface + Opacity-Only Card Fade) */}
      <IncludedSection />

      {/* 8. PROCESS (Rounded Top Dark Band + Vertical Bidirectional Scroll Timeline) */}
      <ProcessTimeline />

      {/* 9. LEADERSHIP (Desktop Subtle Parallax + AVIF/WebP Srcset Portrait + Staggered Chips) */}
      <section
        aria-labelledby="leadership-heading"
        className="relative overflow-x-clip bg-warmCanvas py-14 text-ink md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Portrait */}
            <div ref={leadershipPortraitRef} className="lg:col-span-5">
              <Reveal>
                <motion.div
                  style={enablePortraitParallax ? { y: portraitParallaxY } : undefined}
                  className="relative mx-auto max-w-[440px] lg:mx-0"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -right-4 left-4 top-4 rounded-card-lg bg-electricLime/45 shadow-limeGlow"
                  />
                  <div className="relative overflow-hidden rounded-card-lg border border-ink bg-ink shadow-floating">
                    <picture>
                      <source
                        type="image/avif"
                        srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                        sizes="(max-width: 1023px) 90vw, 440px"
                      />
                      <source
                        type="image/webp"
                        srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                        sizes="(max-width: 1023px) 90vw, 440px"
                      />
                      <img
                        src="/images/director-mohid-960.webp"
                        alt="Mr. Mohid, Creative and Technical Director at JUNXION Digital Studio"
                        width={960}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] max-h-[420px] w-full object-cover object-top md:aspect-[3/4] md:max-h-none"
                      />
                    </picture>
                    <div className="flex items-center justify-between gap-3 border-t border-softGraphite bg-ink px-6 py-4 text-pureWhite">
                      <p className="font-display text-sm font-semibold text-pureWhite sm:text-base">
                        Mr. Mohid, Creative &amp; Technical Director
                      </p>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-electricLime"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            </div>

            {/* Direct Leadership Narrative + Staggered Chip Row */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center gap-2.5">
                  <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                    Leadership
                  </span>
                </div>

                <h2
                  id="leadership-heading"
                  className="font-section-h2 mt-3 font-bold text-ink"
                >
                  Clear direction. Direct accountability.
                </h2>

                <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-softGraphite sm:text-lg">
                  Every JUNXION project is led by a creative and technical director from the first
                  call to launch day. Strategy, design and engineering stay under one direction, so
                  nothing gets lost between steps and every decision is owned.
                </p>

                <Reveal staggerChildren={0.07} y={10}>
                  <ul className="mt-7 flex flex-wrap gap-3">
                    {LEADERSHIP_CHIPS.map((chip) => (
                      <li key={chip}>
                        <RevealItem className="inline-flex items-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-4 py-2 font-display text-sm font-semibold text-ink shadow-card">
                          <span
                            className="h-2 w-2 rounded-full border border-ink bg-electricLime"
                            aria-hidden="true"
                          />
                          <span>{chip}</span>
                        </RevealItem>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/studio"
                    className="group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-ink bg-ink px-7 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                  >
                    <span>Explore the Studio</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    to="/contact"
                    onClick={() => trackEvent('cta_start_project', { location: 'leadership' })}
                    className="group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <FaqSection />

      {/* 11. FINAL CTA BAND (Two Columns: Editorial Copy Left + Mini Brief Right) */}
      <FinalCtaBand />
    </div>
  );
}
