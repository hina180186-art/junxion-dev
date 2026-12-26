import { useMemo } from 'react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import { RefHeroSection } from '../components/home/RefHeroSection';
import { RefHowItWorksSection } from '../components/home/RefHowItWorksSection';
import { RefServicesBento } from '../components/home/RefServicesBento';
import { RefPortfolioSection } from '../components/home/RefPortfolioSection';
import { RefAboutSection } from '../components/home/RefAboutSection';
import { buildRefFaqSchema, RefFaqSection } from '../components/home/RefFaqSection';
import { RefQuoteHubSection } from '../components/home/RefQuoteHubSection';

export function Home() {
  const faqJsonLd = useMemo(() => buildRefFaqSchema(), []);

  return (
    <div className="bg-ink text-ink overflow-x-clip">
      <SeoHead
        title={DEFAULT_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />

      {/* 1. Hero — Above the Fold + Crossed Tilted Electric-Lime Ribbon */}
      <RefHeroSection />

      {/* 2. How Customers Reach You (Sticky Phone + 4 Vertical Rail Steps) */}
      <RefHowItWorksSection />

      {/* 3. Services — Exact 5-Card 3D Bento Grid (Warm Cream Band) */}
      <RefServicesBento />

      {/* 4. Portfolio — Exactly 3 Sleek "Coming soon" Cards */}
      <RefPortfolioSection />

      {/* 5. About & Promises (Real Director Portrait + 3-Col Strip) */}
      <RefAboutSection />

      {/* 6. FAQ (Asymmetric Sticky Split + Warm Cream Active Row) */}
      <RefFaqSection />

      {/* 7. Final Contact & Quote Hub (Electric Lime Band) */}
      <RefQuoteHubSection />
    </div>
  );
}
