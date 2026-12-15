import {
  Component,
  ErrorInfo,
  ReactNode,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useInView, useIsDesktop, useReducedMotion, useSaveData } from '../MotionPrimitives';

const LazyScene3DCanvas = lazy(() => import('./Scene3DCanvas'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback handled by state
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export interface Scene3DProps {
  children: ReactNode;
  fallback: ReactNode;
  minHeight?: number;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  ariaLabel?: string;
}

/**
 * Lazy-loaded, progressive-enhancement WebGL container.
 * Mounts R3F + Three.js chunk ONLY when ALL gates pass:
 * 1) viewport >= 1024px, 2) WebGL available, 3) no prefers-reduced-motion,
 * 4) no Save-Data, 5) near viewport, 6) post-first-paint.
 * Reserves container height to prevent CLS and keeps fallback visible until Canvas creates.
 */
export function Scene3D({
  children,
  fallback,
  minHeight = 420,
  className = '',
  cameraPosition = [0, 0.35, 5.2],
  fov = 34,
  ariaLabel = 'Interactive 3D preview',
}: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();
  const saveData = useSaveData();
  const nearViewport = useInView(containerRef, { rootMargin: '160px', threshold: 0.01 });

  const [firstPaintReady, setFirstPaintReady] = useState(false);
  const [webGLReady, setWebGLReady] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [tabHidden, setTabHidden] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'hidden' : false
  );

  useEffect(() => {
    setWebGLReady(checkWebGLAvailable());
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setFirstPaintReady(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const canLoadChunk =
    isDesktop && webGLReady && !reducedMotion && !saveData && nearViewport && firstPaintReady;

  const isActive = nearViewport && !tabHidden && !reducedMotion;

  return (
    <div
      ref={containerRef}
      style={{ minHeight: `${minHeight}px` }}
      className={`relative w-full overflow-hidden ${className}`.trim()}
      aria-label={ariaLabel}
    >
      {!canLoadChunk ? (
        fallback
      ) : (
        <SceneErrorBoundary fallback={fallback}>
          {!canvasReady && (
            <div className="absolute inset-0 z-10 pointer-events-none">{fallback}</div>
          )}
          <Suspense fallback={fallback}>
            <LazyScene3DCanvas
              active={isActive}
              cameraPosition={cameraPosition}
              fov={fov}
              minHeight={minHeight}
              onReady={() => setCanvasReady(true)}
            >
              {children}
            </LazyScene3DCanvas>
          </Suspense>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
