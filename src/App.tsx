import { Component, type ErrorInfo, type ReactNode, Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { initAnalytics } from './lib/analytics';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { RouteTransition } from './components/MotionPrimitives';
import { Home } from './pages/Home';
import { Studio } from './pages/Studio';
import { Contact } from './pages/Contact';
import { Guides } from './pages/Guides';
import { GuideArticle } from './pages/GuideArticle';

const Portfolio = lazy(() =>
  import('./pages/Portfolio').then((m) => ({ default: m.Portfolio }))
);
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const CustomWebsites = lazy(() =>
  import('./pages/services/CustomWebsites').then((m) => ({ default: m.CustomWebsites }))
);
const WordpressWebsites = lazy(() =>
  import('./pages/services/WordpressWebsites').then((m) => ({ default: m.WordpressWebsites }))
);
const ShopifyStores = lazy(() =>
  import('./pages/services/ShopifyStores').then((m) => ({ default: m.ShopifyStores }))
);
const SeoGoogleGrowth = lazy(() =>
  import('./pages/services/SeoGoogleGrowth').then((m) => ({ default: m.SeoGoogleGrowth }))
);
const AiUgcAds = lazy(() =>
  import('./pages/services/AiUgcAds').then((m) => ({ default: m.AiUgcAds }))
);
const BrandingLogo = lazy(() =>
  import('./pages/services/BrandingLogo').then((m) => ({ default: m.BrandingLogo }))
);
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Terms').then((m) => ({ default: m.Terms })));
const NotFound = lazy(() =>
  import('./pages/PlaceholderPages').then((m) => ({ default: m.NotFound }))
);

const CHUNK_RELOAD_KEY = 'junxion_chunk_reload';

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; isChunkError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: Error) {
    const msg = error?.message || '';
    const isChunkError =
      /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        msg
      );
    return { hasError: true, isChunkError };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const msg = error?.message || '';
    const isChunk =
      /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        msg
      );
    if (isChunk && typeof window !== 'undefined') {
      try {
        if (!window.sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
          window.sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
          window.location.reload();
          return;
        }
      } catch {
        // Ignore storage errors
      }
    }
    void info;
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] bg-warmCanvas text-ink flex items-center justify-center px-5 py-20">
          <div className="max-w-md rounded-[24px] border border-borderNeutral bg-pureWhite p-8 text-center shadow-card space-y-4">
            <h1 className="font-display text-2xl font-bold text-ink">
              Unable to load this page
            </h1>
            <p className="text-sm text-ink/75 leading-relaxed">
              {this.state.isChunkError
                ? 'A newer version of the site is live. Refresh to continue.'
                : 'Something went wrong while switching pages. Please reload or return home.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-ink bg-electricLime px-6 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-pureWhite transition-colors"
              >
                Reload page
              </button>
              <a
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-borderNeutral bg-pureWhite px-6 py-2.5 text-sm font-semibold text-ink hover:border-ink transition-colors"
              >
                Go home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Clear chunk reload guard once a route mounts cleanly
    try {
      window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    } catch {
      // Ignore storage errors
    }

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const id = hash.slice(1);
    let attempts = 0;
    let rafId = 0;

    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      attempts += 1;
      if (attempts < 30) {
        rafId = requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div
      className="min-h-[40vh] bg-ink px-5 sm:px-6 lg:px-8 py-14"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="h-3.5 w-24 rounded-full bg-white/10" />
        <div className="h-9 w-2/3 max-w-md rounded-[12px] bg-white/10" />
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-warmCanvas text-ink overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-electricLime focus:text-ink focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <RouteErrorBoundary key={location.pathname}>
          <Suspense fallback={<RouteFallback />}>
            <RouteTransition routeKey={location.pathname}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/work" element={<Portfolio />} />
                <Route path="/work/:slug" element={<Navigate to="/portfolio" replace />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/custom-websites" element={<CustomWebsites />} />
                <Route path="/services/wordpress-websites" element={<WordpressWebsites />} />
                <Route path="/services/shopify-stores" element={<ShopifyStores />} />
                <Route path="/services/seo-google-growth" element={<SeoGoogleGrowth />} />
                <Route path="/services/ai-ugc-ads" element={<AiUgcAds />} />
                <Route path="/services/branding-logo" element={<BrandingLogo />} />
                <Route path="/studio" element={<Studio />} />
                <Route path="/about" element={<Navigate to="/studio" replace />} />
                <Route path="/guides" element={<Guides />} />
                <Route path="/guides/:slug" element={<GuideArticle />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </RouteTransition>
          </Suspense>
        </RouteErrorBoundary>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
