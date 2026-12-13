import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';
import { Services } from './pages/Services';
import { Studio } from './pages/Studio';
import { Contact } from './pages/Contact';
import { CaseStudyPlaceholder, NotFound, PhaseTwoPlaceholder } from './pages/PlaceholderPages';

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

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToHash />
        <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#161513] overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#B54D28] focus:text-[#FAF8F3] focus:font-semibold"
          >
            Skip to content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Portfolio />} />
              <Route path="/work/:slug" element={<CaseStudyPlaceholder />} />
              <Route path="/services" element={<Services />} />
              <Route path="/studio" element={<Studio />} />
              <Route path="/about" element={<Navigate to="/studio" replace />} />
              <Route path="/portfolio" element={<Navigate to="/work" replace />} />
              <Route path="/contact" element={<Contact />} />
              <Route
                path="/privacy"
                element={
                  <PhaseTwoPlaceholder
                    routeLabel="LEGAL // PRIVACY"
                    title="Privacy Policy"
                    description="Privacy policy covering project inquiries and client communications coming in Phase 2."
                  />
                }
              />
              <Route
                path="/terms"
                element={
                  <PhaseTwoPlaceholder
                    routeLabel="LEGAL // TERMS"
                    title="Terms of Service"
                    description="Scope terms, milestone schedules, and IP handover policy coming in Phase 2."
                  />
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
