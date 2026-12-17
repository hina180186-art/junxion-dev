import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { JUNXION_EASE, useReducedMotion } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

/**
 * Round floating WhatsApp quick-action button.
 * Appears only after scrolling past the hero, hides on /contact and while
 * the final CTA band or footer is visible in the viewport.
 */
export function FloatingWhatsAppButton() {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const [pastHero, setPastHero] = useState(false);
  const [bottomObstructed, setBottomObstructed] = useState(false);

  const isContactRoute = pathname === '/contact' || pathname.startsWith('/contact/');

  useEffect(() => {
    if (isContactRoute) return;

    const evaluateHeroScroll = () => {
      const heroEl = document.getElementById('hero-section');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setPastHero(rect.bottom < window.innerHeight * 0.3);
      } else {
        setPastHero(window.scrollY > 480);
      }
    };

    evaluateHeroScroll();
    window.addEventListener('scroll', evaluateHeroScroll, { passive: true });
    window.addEventListener('resize', evaluateHeroScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluateHeroScroll);
      window.removeEventListener('resize', evaluateHeroScroll);
    };
  }, [isContactRoute, pathname]);

  useEffect(() => {
    if (isContactRoute || typeof IntersectionObserver === 'undefined') {
      setBottomObstructed(false);
      return;
    }

    const footerEl = document.getElementById('site-footer');
    const ctaEl = document.getElementById('final-cta-section');
    const targets = [footerEl, ctaEl].filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0) {
      setBottomObstructed(false);
      return;
    }

    const intersectingSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSet.add(entry.target);
          } else {
            intersectingSet.delete(entry.target);
          }
        });
        setBottomObstructed(intersectingSet.size > 0);
      },
      { threshold: 0.02 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [isContactRoute, pathname]);

  const showButton = !isContactRoute && pastHero && !bottomObstructed && Boolean(SITE_CONFIG.whatsappDirectUrl);

  return (
    <AnimatePresence>
      {showButton && (
        <motion.a
          href={SITE_CONFIG.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackEvent('cta_whatsapp', { location: 'floating_button' })}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 8 }}
          transition={{ duration: reducedMotion ? 0 : 0.2, ease: JUNXION_EASE }}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-electricLime text-ink shadow-floating transition-colors hover:bg-ink hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
