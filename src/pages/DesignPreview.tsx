import { lazy, useRef, useState } from 'react';
import { SeoHead } from '../components/SeoHead';
import { Button } from '../components/ui/Button';
import { Card, Chip } from '../components/ui/Card';
import { Section, SectionHeader } from '../components/ui/Section';
import {
  HoverTilt,
  Marquee,
  Reveal,
  RevealItem,
  ScrollProgressLine,
  useIsDesktop,
  useReducedMotion,
  useSaveData,
} from '../components/MotionPrimitives';
import { Scene3D } from '../components/three/Scene3D';
import { DeviceStackFallback } from '../components/three/DeviceStackFallback';
import { TOKENS } from '../styles/tokens';
import { isWorkVisible } from '../data/work';

const LazyDeviceStack3D = lazy(() =>
  import('../components/three/DeviceStack3D').then((m) => ({ default: m.DeviceStack3D }))
);

export default function DesignPreview() {
  const [loadingDemo, setLoadingDemo] = useState(false);
  const progressSectionRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const reducedMotion = useReducedMotion();
  const saveData = useSaveData();

  const triggerLoading = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 1200);
  };

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Design System Preview — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description="Internal Phase 1 foundation preview for tokens, buttons, cards, chips, motion primitives, and lazy 3D device showcase."
        noIndex
      />

      {/* 1. HEADER & TYPOGRAPHY PREVIEW */}
      <Section tone="ivory" grid borderY compact>
        <div className="space-y-6">
          <Chip variant="sage" dot>
            PHASE 1 // INTERNAL DESIGN SYSTEM PREVIEW (NOINDEX)
          </Chip>

          <SectionHeader
            as="h1"
            immediate
            beforeAccent="Tokens, motion & 3D"
            accent="foundation."
            intro="Interactive preview of the unified UI primitives, Framer Motion components, lazy Scene3D wrapper, and updated Navbar/Footer."
          />

          <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#66615A]">
            <Chip variant="neutral">isDesktop: {String(isDesktop)}</Chip>
            <Chip variant="neutral">reducedMotion: {String(reducedMotion)}</Chip>
            <Chip variant="neutral">saveData: {String(saveData)}</Chip>
          </div>
        </div>
      </Section>

      {/* 2. BUTTON SYSTEM */}
      <Section tone="cream" borderY>
        <SectionHeader
          tone="cream"
          eyebrow="01 // BUTTON SYSTEM"
          beforeAccent="Consistent buttons across"
          accent="every state."
          intro="Primary, secondary, secondary-dark, and tertiary variants in sm/md/lg sizes with min 44px mobile height and 2px arrow hover nudge."
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card surface="white" className="p-6 sm:p-8 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block mb-3">
                PRIMARY &amp; SECONDARY VARIANTS (LIGHT)
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" arrow="right" to="/contact">
                  Primary Large
                </Button>
                <Button variant="primary" size="md" arrow="right">
                  Primary Medium
                </Button>
                <Button variant="primary" size="sm">
                  Small CTA
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6E0D4]">
              <Button variant="secondary" size="lg" arrow="right" to={isWorkVisible ? '/work' : '/services'}>
                Secondary Large
              </Button>
              <Button variant="secondary" size="md" arrow="external" href="https://junxion.dev">
                External Link
              </Button>
              <Button variant="tertiary" size="md" arrow="right" to="/services">
                Tertiary Text Link
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6E0D4]">
              <Button variant="primary" size="md" loading={loadingDemo} onClick={triggerLoading}>
                {loadingDemo ? 'Submitting...' : 'Test Loading State'}
              </Button>
              <Button variant="primary" size="md" disabled arrow="right">
                Disabled Primary
              </Button>
              <Button variant="secondary" size="md" disabled>
                Disabled Secondary
              </Button>
            </div>
          </Card>

          <Card surface="obsidian" className="p-6 sm:p-8 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D4B996] block mb-3">
                DARK SURFACE VARIANTS &amp; CHIPS
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" arrow="right" to="/contact">
                  Start a Project
                </Button>
                <Button variant="secondary-dark" size="lg" arrow="external" href="https://junxion.dev">
                  Message on WhatsApp
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3ABA7] block">
                CHIP &amp; PILL SYSTEM
              </span>
              <div className="flex flex-wrap gap-2">
                <Chip variant="neutral">Neutral</Chip>
                <Chip variant="cream">Soft Cream</Chip>
                <Chip variant="sage" dot>
                  Active Status
                </Chip>
                <Chip variant="terracotta">Flagship</Chip>
                <Chip variant="dark" dot>
                  Dark Token
                </Chip>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* 3. CARD SYSTEM, TOKENS & MOTION PRIMITIVES */}
      <Section tone="ivory" borderY>
        <SectionHeader
          eyebrow="02 // CARDS & MOTION"
          beforeAccent="Tactile surfaces with"
          accent="restrained depth."
          intro="Cards share a 20px radius, 1px hairline border, subtle hover lift, and staggered Framer Motion reveals."
          className="mb-10"
        />

        <Reveal staggerChildren={0.07} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <RevealItem>
            <HoverTilt maxTilt={6}>
              <Card surface="white" interactive className="p-7 h-full space-y-3">
                <Chip variant="cream">HOVER TILT (MAX 6 DEG)</Chip>
                <h3 className="font-sans text-xl font-bold">Desktop Pointer Tilt</h3>
                <p className="text-sm text-[#66615A] leading-relaxed">
                  Tilts smoothly up to 6 degrees on desktop mice; cleanly flat on touch devices and
                  under reduced motion.
                </p>
              </Card>
            </HoverTilt>
          </RevealItem>

          <RevealItem>
            <Card surface="cream" interactive className="p-7 h-full space-y-3">
              <Chip variant="neutral">TOKENS SYNCED</Chip>
              <h3 className="font-sans text-xl font-bold">Unified Surface Tokens</h3>
              <p className="text-sm text-[#66615A] leading-relaxed">
                Radius ({TOKENS.radius.card}), Canvas ({TOKENS.colors.warmCanvas}), Border (
                {TOKENS.colors.borderNeutral}), and Electric Lime ({TOKENS.colors.electricLime}).
              </p>
            </Card>
          </RevealItem>

          <RevealItem>
            <Card surface="dashed" interactive className="p-7 h-full flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <Chip variant="terracotta">DASHED SLOT</Chip>
                <h3 className="font-sans text-xl font-bold">Upcoming project slot</h3>
                <p className="text-sm text-[#66615A]">
                  Dashed card preview for upcoming case studies.
                </p>
              </div>
              <Button variant="primary" size="md" arrow="right" to="/contact">
                Start a Project
              </Button>
            </Card>
          </RevealItem>
        </Reveal>

        <Marquee
          items={[
            'REDUCED MOTION SAFE',
            'PAUSES ON HOVER',
            'FRAMER MOTION PRIMITIVES',
            'ZERO GSAP / ZERO LENIS',
          ]}
          className="rounded-[20px]"
        />
      </Section>

      {/* 4. SCROLL PROGRESS LINE PREVIEW */}
      <section ref={progressSectionRef} className="py-16 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <SectionHeader
            tone="cream"
            eyebrow="03 // SCROLL PROGRESS LINE"
            beforeAccent="Scroll-linked"
            accent="process line."
          />
          <div className="rounded-[20px] bg-white border border-[#E6E0D4] overflow-hidden">
            <div className="h-[3px] w-full bg-[#E6E0D4]">
              <ScrollProgressLine targetRef={progressSectionRef} className="h-[3px]" />
            </div>
            <div className="p-6 text-sm text-[#66615A]">
              Scroll down and up across this section to watch the Terracotta progress bar animate
              along the top border.
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3D INFRASTRUCTURE PREVIEW */}
      <Section tone="ivory">
        <SectionHeader
          eyebrow="04 // LAZY 3D INFRASTRUCTURE"
          beforeAccent="Progressive WebGL with"
          accent="mobile fallback."
          intro="Scene3D isolates Three.js into an async chunk and renders interactive WebGL only when desktop (>= 1024px), WebGL, reduced-motion, Save-Data, viewport, and first-paint gates all pass."
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block">
              LIVE SCENE3D CONTAINER (ACTIVE ON &gt;= 1024PX DESKTOP, FALLBACK ON MOBILE)
            </span>
            <Card surface="ivory" className="overflow-hidden">
              <Scene3D
                minHeight={440}
                fallback={<DeviceStackFallback />}
                ariaLabel="3D laptop and phone preview labelled Sample data"
              >
                <LazyDeviceStack3D />
              </Scene3D>
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] block">
              STATIC FALLBACK PREVIEW (ALWAYS LIGHTWEIGHT)
            </span>
            <DeviceStackFallback />
          </div>
        </div>
      </Section>
    </div>
  );
}
