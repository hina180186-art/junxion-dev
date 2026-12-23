import { useMemo } from 'react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import { HeroPropellerSection } from '../components/home/HeroPropellerSection';
import { LimeMarqueeStrip } from '../components/home/LimeMarqueeStrip';
import { TransformationStage } from '../components/home/TransformationStage';
import { AutomationFlowSection } from '../components/home/AutomationFlowSection';
import { PuzzlePortfolioSection } from '../components/home/PuzzlePortfolioSection';
import { ServiceSwitcherSection } from '../components/home/ServiceSwitcherSection';
import { LeadershipPromisesSection } from '../components/home/LeadershipPromisesSection';
import { buildHomeFaqSchema, HomeFaqSection } from '../components/home/HomeFaqSection';
import { ConversionHubSection } from '../components/home/ConversionHubSection';
import { WorkWithUsRibbon } from '../components/home/WorkWithUsRibbon';

export function Home() {
  const faqJsonLd = useMemo(() => buildHomeFaqSchema(), []);

  return (
    <div className="bg-ink text-ink overflow-x-clip">
      <SeoHead
        title={DEFAULT_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />

      {/* 1. Hyper-Realistic 3D Liquid-Glass Propeller Hero + Glass Proof Dock */}
      <HeroPropellerSection />

      {/* 2. Athletic Glassmorphism Electric-Lime Marquee Strip */}
      <LimeMarqueeStrip />

      {/* 3. Multi-Business Transformation Stage (Before/After Slider + Live Demo + Speed) */}
      <TransformationStage />

      {/* 4. 4-Node Scroll-Driven Energy Flow Automation Engine */}
      <AutomationFlowSection />

      {/* 5. 5-Card Interlocking Puzzle Portfolio Showcase (All Coming Soon) */}
      <PuzzlePortfolioSection />

      {/* 6. Option B Interactive Glassmorphic Service Switcher */}
      <ServiceSwitcherSection />

      {/* 7. Dedicated Leadership & Written Promises Band */}
      <LeadershipPromisesSection />

      {/* 8. Dedicated Glassmorphic Animated FAQs (synced with FAQPage JSON-LD) */}
      <HomeFaqSection />

      {/* 9. 30-Second Glassmorphic Conversion Hub (WhatsApp + Quote Form) */}
      <ConversionHubSection />

      {/* 10. Work With Us Infinite Carousel Ribbon (directly above untouched Footer) */}
      <WorkWithUsRibbon />
    </div>
  );
}
