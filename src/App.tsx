import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { RouteTransition } from './components/MotionPrimitives';
import { Home } from './pages/Home';

const Portfolio = lazy(() =>
  import('./pages/Portfolio').then((m) => ({ default: m.Portfolio }))
);
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })));
const Studio = lazy(() => import('./pages/Studio').then((m) => ({ default: m.Studio })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.Privacy })));
const Terms = lazy(() => import('./pages/Terms').then((m) => ({ default: m.Terms })));
const NotFound = lazy(() =>
  import('./pages/PlaceholderPages').then((m) => ({ default: m.NotFound }))
);
const DesignPreview = lazy(() => import('./pages/DesignPreview'));

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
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
      if (attempts < 24) {
        rafId = requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();
    return () => cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return <div className="min-h-[110vh] bg-[#F4F1E9]" aria-hidden="true" />;
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1E9] text-[#141512] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#D7F36A] focus:text-[#141512] focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <RouteTransition routeKey={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Portfolio />} />
              <Route path="/work/:slug" element={<Navigate to="/work" replace />} />
              <Route path="/services" element={<Services />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/about" element={<Navigate to="/studio" replace />} />
              <Route path="/portfolio" element={<Navigate to="/work" replace />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/design-preview" element={<DesignPreview />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </RouteTransition>
        </Suspense>
      </main>

      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToHash />
        <AppShell />
      </BrowserRouter>
      {import.meta.env.PROD && <Analytics mode="production" />}
    </MotionConfig>
  );
}

export default App;
