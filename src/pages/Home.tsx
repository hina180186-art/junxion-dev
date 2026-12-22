import { type MouseEvent as ReactMouseEvent, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import {
  useDesktopFinePointer,
  useIsDesktop,
  useReducedMotion,
} from '../components/MotionPrimitives';
import { ParallaxLayer } from '../lib/motion';
import { HeroShowcaseLazy } from '../components/home/HeroShowcaseLazy';
import { ServicesPillarBand } from '../components/home/ServicesPillarBand';
import { CapabilityShowcase } from '../components/home/CapabilityShowcase';
import { SelectedWorkSection } from '../components/home/SelectedWorkSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { ComparisonSection } from '../components/home/ComparisonSection';
import { IncludedSection } from '../components/home/IncludedSection';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { FaqSection } from '../components/home/FaqSection';
import { FinalCtaBand } from '../components/home/FinalCtaBand';
import { buildFaqPageSchema } from '../data/faqs';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

const PROOF_METRICS = [
  { figure: '24h', label: 'Clear reply on every enquiry' },
  { figure: '100%', label: 'Source code, domains & accounts yours' },
  { figure: '1', label: 'Written fixed quote before work starts' },
] as const;

const LEADERSHIP_CHIPS = [
  'Strategy & Direction',
  'Full-Stack Engineering',
  'Quality Control',
] as const;

export function Home() {
  const faqJsonLd = useMemo(() => buildFaqPageSchema(), []);
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const finePointer = useDesktopFinePointer();

  const heroRef = useRef<HTMLElement>(null);
  const pointerTargetRef = useRef({ x: 65, y: 45 });
  const pointerCurrentRef = useRef({ x: 65, y: 45 });
  const rafGlowRef = useRef(0);

  // Subtle hero scroll-exit choreography (desktop only; keeps above-the-fold H1 crisp opacity: 1 at scrollY=0)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], [0, -24]);
  const heroTextOpacity = useTransform(heroScroll, [0, 0.9], [1, 0.25]);
  const hero3dScale = useTransform(heroScroll, [0, 1], [1, 1.05]);
  const hero3dOpacity = useTransform(heroScroll, [0, 0.95], [1, 0.2]);
  const enableHeroExit = isDesktop && !reducedMotion;

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    if (!finePointer || reducedMotion) {
      heroEl.style.setProperty('--hero-glow-opacity', '0');
      return;
    }

    let active = true;
    heroEl.style.setProperty('--hero-glow-x', '65%');
    heroEl.style.setProperty('--hero-glow-y', '45%');
    heroEl.style.setProperty('--hero-glow-opacity', '1');

    return () => {
      active = false;
      void active;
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

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title={DEFAULT_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />

      {/* 1. HERO (Immediate Opacity 1 LCP H1 + Protected HeroDeviceShowcase3D) */}
      <section
        id="hero-section"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        aria-labelledby="hero-heading"
        className="bg-architectural-grid relative overflow-x-clip py-12 md:py-16 lg:py-20"
      >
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

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy (Mounts immediately visible at opacity: 1 for LCP) */}
            <motion.div
              style={enableHeroExit ? { y: heroTextY, opacity: heroTextOpacity } : undefined}
              className="lg:col-span-5"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-technical text-ink/70">
                — Design &amp; development studio · Gujranwala
              </p>

              <h1 id="hero-heading" className="font-display-hero mt-4 font-bold text-ink">
                Websites and systems that turn visitors into{' '}
                <span className="font-serif font-normal italic underline decoration-electricLime decoration-4 underline-offset-4 whitespace-nowrap">
                  customers.
                </span>
              </h1>

              <p className="font-body-fluid mt-5 max-w-lg text-ink/75">
                Custom-coded websites for clinics, gyms, restaurants, and growing brands. Fixed
                quote first. WhatsApp reply within 24 hours.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'hero' })}
                  className="btn-shine-sweep group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-ink bg-electricLime px-7 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#capability-showcase"
                  className="group inline-flex min-h-[48px] shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-warmCanvas"
                >
                  <span>See Live Previews</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Right R3F Procedural 3D Device Showcase (untouched scene code) */}
            <motion.div
              style={enableHeroExit ? { scale: hero3dScale, opacity: hero3dOpacity } : undefined}
              className="lg:col-span-7"
            >
              <HeroShowcaseLazy />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BIG-TYPE PROOF STRIP (Verified studio guarantees) */}
      <section
        aria-label="Studio guarantees"
        className="rounded-t-[28px] md:rounded-t-[32px] border-t border-borderNeutral bg-pureWhite py-10 md:py-14"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 md:gap-10">
            {PROOF_METRICS.map((item) => (
              <div
                key={item.figure}
                className="flex flex-col border-t border-borderNeutral pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <span className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-ink tabular-nums leading-none">
                  {item.figure}
                </span>
                <span className="mt-2.5 text-sm sm:text-base text-ink/75 max-w-[26ch]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES BENTO BAND (#141512 Ink Sheet) */}
      <ServicesPillarBand />

      {/* 3B. INTERACTIVE LIVE CAPABILITY SHOWCASE (Pure White Sheet) */}
      <CapabilityShowcase />

      {/* 4. SELECTED WORK (Hidden automatically while liveCount === 0) */}
      <SelectedWorkSection />

      {/* 5. TESTIMONIALS (Hidden automatically while empty) */}
      <TestimonialsSection />

      {/* 6. WHY JUNXION (Warm Canvas Sheet — Row 1 Active by Default) */}
      <ComparisonSection />

      {/* 7. INCLUDED IN EVERY PROJECT (Pure White Overlapping Sheet — 6-Tile Unequal Bento) */}
      <IncludedSection />

      {/* 8. PROCESS (#141512 Ink Sheet — Strictly Monotonic Scroll Rail) */}
      <ProcessTimeline />

      {/* 9. LEADERSHIP / STUDIO DIRECTION (Warm Canvas Sheet + ScrubText) */}
      <section
        aria-labelledby="leadership-heading"
        className="relative overflow-x-clip bg-warmCanvas py-16 text-ink md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <ParallaxLayer offsetPx={16}>
                <div className="relative mx-auto max-w-[400px] lg:mx-0">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-[32px] bg-electricLime/20 blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[24px] md:rounded-[28px] border border-ink bg-ink shadow-floating">
                    <picture>
                      <source
                        type="image/avif"
                        srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                        sizes="(max-width: 1023px) 90vw, 400px"
                      />
                      <source
                        type="image/webp"
                        srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                        sizes="(max-width: 1023px) 90vw, 400px"
                      />
                      <img
                        src="/images/director-mohid-960.webp"
                        alt="Mr. Mohid, Creative and Technical Director at JUNXION Digital Studio"
                        width={960}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </picture>
                    <div className="flex items-center justify-between gap-3 border-t border-warmCanvas/15 bg-ink px-6 pt-4 pb-5">
                      <div>
                        <p className="font-display text-base font-bold text-pureWhite leading-snug">
                          {SITE_CONFIG.directorName}
                        </p>
                        <p className="text-xs text-warmCanvas/80 mt-0.5 leading-snug">
                          Creative &amp; Technical Director
                        </p>
                      </div>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-electricLime"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </ParallaxLayer>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
                — Studio direction
              </p>

              <h2 id="leadership-heading" className="font-section-h2 mt-3 font-bold text-ink">
                Clear direction. Direct accountability.
              </h2>

              <div className="mt-6 max-w-2xl">
                <p className="font-display text-lg sm:text-xl lg:text-2xl leading-[1.45] font-medium text-ink tracking-tight">
                  Every JUNXION project is led by a creative and technical director from the first
                  call to launch day. Strategy, design, and engineering stay under one direction, so
                  nothing gets lost between steps and every decision is owned.
                </p>
              </div>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {LEADERSHIP_CHIPS.map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full border border-borderNeutral bg-pureWhite px-4 py-2 font-display text-sm font-semibold text-ink shadow-card"
                  >
                    <span
                      className="h-2 w-2 rounded-full border border-ink bg-electricLime"
                      aria-hidden="true"
                    />
                    <span>{chip}</span>
                  </li>
                ))}
              </ul>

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
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ (Pure White Sheet) */}
      <FaqSection />

      {/* 11. FINAL CTA BAND (Electric Lime Sheet) */}
      <FinalCtaBand />
    </div>
  );
}
