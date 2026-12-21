import { Component, type ErrorInfo, type ReactNode, Suspense, lazy, useEffect, useState } from 'react';
import { useIsDesktop, useReducedMotion, useSaveData } from '../MotionPrimitives';

const LazyHeroDeviceShowcase3D = lazy(() => import('./HeroDeviceShowcase3D'));

function StaticCardPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[390px] w-full items-center justify-center sm:h-[430px] lg:h-[600px]"
    >
      <div className="relative w-full max-w-[460px] rounded-card-lg border border-borderNeutral bg-ink p-4 shadow-floating sm:p-5">
        <div className="flex items-center justify-between border-b border-softGraphite pb-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-softGraphite" />
            <span className="h-2.5 w-2.5 rounded-full bg-softGraphite" />
            <span className="h-2.5 w-2.5 rounded-full bg-electricLime" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-technical text-mutedStone">
            CUSTOM WEBSITE PREVIEW
          </span>
        </div>

        <div className="mt-4 grid grid-cols-12 gap-3">
          <div className="col-span-8 space-y-3 rounded-control bg-softGraphite/70 p-4 sm:p-5">
            <span className="block font-display text-lg font-bold tracking-editorial text-pureWhite sm:text-xl">
              Your project{' '}
              <span className="text-electricLime">goes here.</span>
            </span>
            <span className="block h-2 w-5/6 rounded bg-mutedStone/35" />
            <div className="pt-2">
              <span className="inline-flex h-8 items-center rounded-full bg-electricLime px-4 font-display text-xs font-bold text-ink">
                Start a Project →
              </span>
            </div>
          </div>

          <div className="col-span-4 flex flex-col justify-between rounded-control border border-pureWhite/15 bg-softGraphite p-3">
            <span className="block font-display text-xs font-bold text-electricLime">
              Go live.
            </span>
            <span className="mt-3 block h-14 w-full rounded bg-ink/80" />
            <span className="mt-3 block h-5 w-full rounded-full bg-electricLime" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroPosterFallback({ isDesktop }: { isDesktop: boolean }) {
  const [posterFailed, setPosterFailed] = useState(false);

  if (posterFailed) {
    return <StaticCardPlaceholder />;
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[390px] w-full items-center justify-center sm:h-[430px] lg:h-[600px]"
    >
      <img
        src={isDesktop ? '/mockups/hero-poster-desktop.webp' : '/mockups/hero-poster-mobile.webp'}
        alt=""
        width={isDesktop ? 1400 : 900}
        height={isDesktop ? 1000 : 800}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onError={() => setPosterFailed(true)}
        className="h-full w-full select-none object-contain pointer-events-none"
      />
    </div>
  );
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; onError?: () => void },
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroShowcaseLazy() {
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();
  const saveData = useSaveData();
  const [mount3D, setMount3D] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const handleIntentMount = () => setMount3D(true);

  // Defer 3D chunk until after first paint + idle (or interaction) so H1 stays the fast LCP element
  useEffect(() => {
    if (saveData || typeof window === 'undefined') return;

    let cancelled = false;
    let rafId = 0;
    let idleId = 0;
    let timerId = 0;

    const triggerMount = () => {
      if (!cancelled) setMount3D(true);
    };

    const onIntent = () => {
      triggerMount();
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('scroll', onIntent);
      window.removeEventListener('keydown', onIntent);
    };

    window.addEventListener('pointerdown', onIntent, { passive: true, once: true });
    window.addEventListener('touchstart', onIntent, { passive: true, once: true });
    window.addEventListener('scroll', onIntent, { passive: true, once: true });
    window.addEventListener('keydown', onIntent, { passive: true, once: true });

    const scheduleIdle = () => {
      if (cancelled) return;
      if (!isDesktop) {
        // Mobile/tablet: prioritize fast poster LCP & zero main-thread TBT on initial load;
        // hydrates immediately on any touch/scroll/key interaction or after idle settles.
        timerId = window.setTimeout(triggerMount, 8500);
        return;
      }
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (w.requestIdleCallback) {
        idleId = w.requestIdleCallback(triggerMount, { timeout: 900 });
      } else {
        timerId = window.setTimeout(triggerMount, 800);
      }
    };

    rafId = requestAnimationFrame(() => {
      requestAnimationFrame(scheduleIdle);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanupListeners();
      const w = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [isDesktop, saveData]);

  const fallback = <HeroPosterFallback isDesktop={isDesktop} />;

  return (
    <div
      onMouseEnter={handleIntentMount}
      className="relative h-[390px] w-full sm:h-[430px] lg:h-[600px]"
    >
      {/* Poster stays smoothly opaque until the live 3D canvas renders frame 1 (zero blank flash, CLS 0) */}
      <div
        className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
          canvasReady && !webglFailed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {fallback}
      </div>

      {mount3D && !webglFailed && (
        <div
          className={`relative z-20 h-full w-full transition-opacity duration-300 ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <WebGLErrorBoundary fallback={null} onError={() => setWebglFailed(true)}>
            <Suspense fallback={null}>
              <LazyHeroDeviceShowcase3D
                isMobile={!isDesktop}
                reducedMotion={reducedMotion}
                onReady={() => setCanvasReady(true)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}
    </div>
  );
}
