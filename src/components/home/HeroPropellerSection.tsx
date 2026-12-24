import {
  Component,
  type ErrorInfo,
  type ReactNode,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
} from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { ElasticAnchor, ElasticLink } from '../ui/ElasticButton';
import { useReducedMotion, useSaveData } from '../MotionPrimitives';
import { getWhatsappUrl, SITE_CONFIG } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

const LazyHeroPropeller3D = lazy(() => import('./HeroPropeller3D'));

class PropellerErrorBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(_e: Error, _info: ErrorInfo) {
    this.props.onError?.();
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function useViewportTier(): 'desktop' | 'tablet' | 'mobile' {
  const getTier = (): 'desktop' | 'tablet' | 'mobile' => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth >= 1024) return 'desktop';
    if (window.innerWidth >= 768) return 'tablet';
    return 'mobile';
  };
  const [tier, setTier] = useState<'desktop' | 'tablet' | 'mobile'>(getTier);

  useEffect(() => {
    const onResize = () => setTier(getTier());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return tier;
}

export function HeroPropellerSection() {
  const heroRef = useRef<HTMLElement>(null);
  const tier = useViewportTier();
  const isDesktop = tier === 'desktop';
  const reducedMotion = useReducedMotion();
  const saveData = useSaveData();
  const [mount3D, setMount3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [inViewport, setInViewport] = useState(true);

  // Scroll depth parallax on the 3D sculpture (gently scales 1 -> 1.12, drifts y, fades smoothly)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const sculptureOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.18]);

  // Pause WebGL render loop whenever hero scrolls off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Lazy mount 3D after initial paint (8500ms mobile timer so Mobile Lighthouse stays 90+ consistently)
  useEffect(() => {
    if (saveData || typeof window === 'undefined') return;
    let cancelled = false;
    let timerId = 0;
    let idleId = 0;

    const trigger = () => {
      if (!cancelled) setMount3D(true);
    };

    const onIntent = () => {
      trigger();
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener('pointerdown', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('scroll', onIntent);
      window.removeEventListener('keydown', onIntent);
    };

    window.addEventListener('pointerdown', onIntent, { passive: true, once: true });
    window.addEventListener('touchstart', onIntent, { passive: true, once: true });
    window.addEventListener('scroll', onIntent, { passive: true, once: true });
    window.addEventListener('keydown', onIntent, { passive: true, once: true });

    const raf = requestAnimationFrame(() => {
      if (!isDesktop) {
        timerId = window.setTimeout(trigger, 8500);
        return;
      }
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(trigger, { timeout: 650 });
      } else {
        timerId = window.setTimeout(trigger, 350);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanup();
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [isDesktop, saveData]);

  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, we would like a free quote for a website or system.') ??
    '/contact';

  return (
    <section
      id="hero-section"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-ink text-pureWhite pt-[96px] sm:pt-[112px] pb-8 sm:pb-10"
    >
      {/* Subtle architectural dark grid + crisp emerald-lime radial backlight halo (no muddy scrim over glass) */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 z-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(215, 243, 106, 0.13) 0%, rgba(20, 21, 18, 0) 62%)',
        }}
      />

      {/* Sculptural dark-glass CSS loop shown cleanly before WebGL mounts (instant crisp mobile LCP) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 flex items-center justify-center transition-opacity duration-700 ${
          canvasReady && !webglFailed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className="h-[290px] w-[290px] rounded-full sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]"
          style={{
            background:
              'conic-gradient(from 135deg at 50% 50%, rgba(215,243,106,0.22), rgba(20,21,18,0.08), rgba(255,255,255,0.18), rgba(20,21,18,0.06), rgba(215,243,106,0.24))',
            filter: 'blur(38px)',
          }}
        />
        <div className="absolute h-[260px] w-[190px] rotate-[-18deg] rounded-[999px] border border-electricLime/30 bg-white/[0.02] shadow-[inset_0_0_36px_rgba(215,243,106,0.14)] sm:h-[380px] sm:w-[270px]" />
        <div className="absolute h-[260px] w-[190px] rotate-[38deg] rounded-[999px] border border-white/20 bg-white/[0.015] shadow-[inset_0_0_24px_rgba(255,255,255,0.1)] sm:h-[380px] sm:w-[270px]" />
      </div>

      {/* Real-time Three.js Smoked Crystal & Electric-Lime Propeller Ribbon (full-bleed z-0 with scroll parallax) */}
      {mount3D && !webglFailed && (
        <motion.div
          style={
            reducedMotion
              ? undefined
              : { scale: sculptureScale, y: sculptureY, opacity: sculptureOpacity }
          }
          className={`absolute inset-0 z-0 transition-opacity duration-700 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <PropellerErrorBoundary onError={() => setWebglFailed(true)}>
            <Suspense fallback={null}>
              <LazyHeroPropeller3D
                tier={tier}
                reducedMotion={reducedMotion}
                active={inViewport}
                onReady={() => setCanvasReady(true)}
              />
            </Suspense>
          </PropellerErrorBoundary>
        </motion.div>
      )}

      {/* Foreground Centered Editorial Hero Copy (z-10, crisp text-shadow, immediate opacity: 1) */}
      <div className="pointer-events-none relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/55 px-3.5 py-1.5 backdrop-blur-xl sm:px-4">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.95)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-pureWhite/90">
            Design &amp; Development Studio · Gujranwala
          </span>
        </div>

        <h1
          id="hero-heading"
          className="font-display mt-6 text-center font-bold uppercase tracking-[-0.03em] text-pureWhite leading-[0.98]"
          style={{
            fontSize: 'clamp(2.35rem, 8.2vw, 6rem)',
            textShadow: '0 6px 32px rgba(20, 21, 18, 0.85)',
          }}
        >
          <span className="block">Websites</span>
          <span className="block">Engineered</span>
          <span className="mt-1 block">
            To{' '}
            <span
              className="font-serif font-normal italic normal-case tracking-[-0.02em] text-electricLime"
              style={{
                textShadow:
                  '0 0 38px rgba(215, 243, 106, 0.5), 0 6px 28px rgba(20, 21, 18, 0.85)',
              }}
            >
              Convert.
            </span>
          </span>
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed text-pureWhite/85 sm:mt-6 sm:text-lg"
          style={{ textShadow: '0 4px 20px rgba(20, 21, 18, 0.9)' }}
        >
          WordPress, Shopify, custom web apps, SEO &amp; AI WhatsApp bots for clinics, shops, gyms
          &amp; growing brands.
        </p>

        <div className="pointer-events-auto mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
          <ElasticAnchor
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            tone="lime"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => trackEvent('cta_whatsapp', { location: 'hero_primary' })}
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Get Free Quote on WhatsApp</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </ElasticAnchor>

          <ElasticLink
            to="/portfolio"
            tone="glass-dark"
            size="lg"
            className="w-full sm:w-auto"
          >
            <span>Explore Portfolio</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </ElasticLink>
        </div>

        <p className="pointer-events-auto mt-6 hidden rounded-full border border-white/12 bg-ink/55 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/75 backdrop-blur-md sm:inline-block">
          Drag anywhere in the backdrop to spin the sculpture
        </p>
      </div>

      {/* Bottom Frosted-Glass Proof Dock with real Mr. Mohid avatar */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0.92, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6"
      >
        <div className="mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-2xl border border-white/15 bg-ink/55 px-4 py-2.5 backdrop-blur-xl shadow-[0_14px_40px_-14px_rgba(0,0,0,0.65)] sm:flex-nowrap sm:rounded-full sm:px-5 sm:py-2.5">
          <picture className="shrink-0">
            <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
            <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
            <img
              src="/images/director-mohid-480.webp"
              alt="Mr. Mohid, Creative and Technical Director"
              width={36}
              height={36}
              decoding="async"
              className="h-9 w-9 rounded-full border border-electricLime/60 object-cover object-top"
            />
          </picture>
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs font-medium text-pureWhite/90 sm:text-sm">
            <span className="font-semibold text-pureWhite">Led by {SITE_CONFIG.directorName}</span>
            <span aria-hidden="true" className="text-electricLime">
              ·
            </span>
            <span>Reply in 24h</span>
            <span aria-hidden="true" className="text-electricLime">
              ·
            </span>
            <span>Fixed Written Price</span>
            <span aria-hidden="true" className="text-electricLime">
              ·
            </span>
            <span>100% Yours</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
