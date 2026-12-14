import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { PROJECTS } from '../data/projects';
import {
  FadeUp,
  JUNXION_EASE,
  ProcessScrollBar,
  SplitHeadline,
} from '../components/MotionPrimitives';
import { HeroShowcase } from '../components/HeroShowcase';
import { ConceptMockup, PhilosophyGlassSculpture } from '../components/ConceptVisuals';
import {
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  SeoHead,
} from '../components/SeoHead';

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const processSectionRef = useRef<HTMLElement>(null);

  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with ${SITE_CONFIG.studioName}.`
  );

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead title={DEFAULT_SEO_TITLE} description={DEFAULT_SEO_DESCRIPTION} />

      {/* 1. HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid overflow-hidden pt-7 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E6E0D4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[min(920px,95vw)] h-[360px] rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(181, 77, 40, 0.14), rgba(18, 60, 45, 0.12) 55%, transparent 80%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <FadeUp immediate>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] mb-4 sm:mb-5">
                FOUNDER-LED DIGITAL STUDIO · WEB / APPS / AI SYSTEMS
              </p>
            </FadeUp>

            <SplitHeadline
              as="h1"
              immediate
              className="font-display-hero text-[#161513] mb-4 sm:mb-5"
            >
              Websites and systems that
              <br className="hidden lg:block" />{' '}
              turn visitors into{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                customers.
              </span>
            </SplitHeadline>

            <FadeUp immediate delay={0.1}>
              <p className="font-body-fluid text-[#66615A] max-w-2xl mx-auto mb-3">
                I design and build websites, apps and automation for businesses that are done with
                templates. You work directly with the person building it.
              </p>

              <p className="text-sm sm:text-base font-medium text-[#66615A] max-w-2xl mx-auto mb-6 sm:mb-7">
                Built for clinics, gyms, restaurants, shops and growing startups.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-3 sm:mb-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors shadow-[0_10px_28px_-8px_rgba(181,77,40,0.45)]"
                >
                  <span>Book a Project Call</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>

                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-white hover:bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513] text-base font-semibold transition-colors"
                >
                  <span>See the Work</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>

              <p className="font-mono text-xs text-[#66615A] mb-2 md:mb-7">
                Replies within 24 hours.
              </p>
            </FadeUp>
          </div>

          <FadeUp immediate delay={0.16}>
            <div className="flex flex-col">
              {/* Glass Zone 2: Above showcase on desktop (>= 768px), below device preview on mobile (< 768px) */}
              <div className="order-2 md:order-1 mt-6 md:mt-0 flex flex-wrap items-center justify-center gap-2">
                {SITE_CONFIG.telemetryPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-[#E6E0D4] font-mono text-xs uppercase tracking-[0.16em] text-[#161513]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C81E1E]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              <div className="order-1 md:order-2">
                <HeroShowcase />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 2. MARQUEE (#0B0F0D) */}
      <section
        aria-label="Studio capabilities ticker"
        className="marquee-wrap bg-[#0B0F0D] text-[#FAF8F3] py-4 border-b border-white/10 overflow-hidden select-none"
      >
        <div className="animate-junxion-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {SITE_CONFIG.marqueeItems.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center shrink-0">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] px-5 sm:px-7 whitespace-nowrap text-[#FAF8F3]">
                    {item}
                  </span>
                  <span aria-hidden="true" className="text-[#D4B996] text-xs">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 3. 01 // SELECTED WORK (#FAF8F3) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
            01 // SELECTED WORK
          </span>
          <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-3">
            Four studio concepts.
            <br className="hidden lg:block" />{' '}
            <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
              Built like real projects.
            </span>
          </SplitHeadline>
          <p className="font-body-fluid text-[#66615A]">
            Each one starts with a business problem, not a template. Here is what I built and why.
          </p>
        </div>

        {/* Asymmetric Editorial Grid (7-col SteelKhata + 5-col stacked Clinic/Gym + 12-col Royal Meridian) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* SteelKhata AI (7 cols) */}
          <Link
            to={`/work/${PROJECTS[0].slug}`}
            className="lg:col-span-7 group rounded-2xl overflow-hidden border border-[#E6E0D4] bg-white flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/45 hover:shadow-[0_20px_50px_-15px_rgba(22,21,19,0.1)]"
          >
            <div className="flex-1 min-h-[260px] sm:min-h-[340px]">
              <ConceptMockup id={PROJECTS[0].slug} />
            </div>
            <div className="p-6 border-t border-[#E6E0D4] bg-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513]">
                    {PROJECTS[0].status === 'live' ? 'Live Project' : 'Studio Concept'}
                  </span>
                  <span className="font-mono text-xs text-[#66615A]">{PROJECTS[0].type}</span>
                </div>
                <h3 className="font-sans text-xl font-bold text-[#161513] mb-1">
                  {PROJECTS[0].title}
                </h3>
                <p className="text-sm text-[#66615A]">{PROJECTS[0].problem}</p>
              </div>
              <span className="font-sans text-sm font-semibold text-[#B54D28] shrink-0 group-hover:translate-x-0.5 transition-transform duration-200">
                View Case →
              </span>
            </div>
          </Link>

          {/* Insta Skin Clinic + Apex Arena Gym (Stacked 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            {PROJECTS.slice(1, 3).map((project) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="group rounded-2xl overflow-hidden border border-[#E6E0D4] bg-white flex-1 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/45 hover:shadow-[0_20px_50px_-15px_rgba(22,21,19,0.1)]"
              >
                <div className="min-h-[168px] flex-1">
                  <ConceptMockup id={project.slug} />
                </div>
                <div className="p-5 border-t border-[#E6E0D4] bg-white flex items-end justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513]">
                        {project.status === 'live' ? 'Live Project' : 'Studio Concept'}
                      </span>
                      <span className="font-mono text-xs text-[#66615A]">{project.type}</span>
                    </div>
                    <h3 className="font-sans text-lg font-bold text-[#161513] mb-0.5">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#66615A]">{project.problem}</p>
                  </div>
                  <span className="font-sans text-xs sm:text-sm font-semibold text-[#B54D28] shrink-0 group-hover:translate-x-0.5 transition-transform duration-200">
                    View Case →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* The Royal Meridian (Full 12 cols) */}
          <Link
            to={`/work/${PROJECTS[3].slug}`}
            className="lg:col-span-12 group rounded-2xl overflow-hidden border border-[#E6E0D4] bg-white flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/45 hover:shadow-[0_20px_50px_-15px_rgba(22,21,19,0.1)]"
          >
            <div className="h-[220px] sm:h-[290px]">
              <ConceptMockup id={PROJECTS[3].slug} />
            </div>
            <div className="p-6 sm:px-8 border-t border-[#E6E0D4] bg-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#161513]">
                    {PROJECTS[3].status === 'live' ? 'Live Project' : 'Studio Concept'}
                  </span>
                  <span className="font-mono text-xs text-[#66615A]">{PROJECTS[3].type}</span>
                </div>
                <h3 className="font-sans text-xl font-bold text-[#161513] mb-1">
                  {PROJECTS[3].title}
                </h3>
                <p className="text-sm text-[#66615A]">{PROJECTS[3].problem}</p>
              </div>
              <span className="font-sans text-sm font-semibold text-[#B54D28] shrink-0 group-hover:translate-x-0.5 transition-transform duration-200">
                View Case →
              </span>
            </div>
          </Link>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E6E0D4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#66615A]">
            Studio concepts built to demonstrate my approach.
          </p>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-base font-semibold text-[#161513] hover:text-[#B54D28] transition-colors duration-200 min-h-[44px]"
          >
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">
              View All Work →
            </span>
          </Link>
        </div>
      </section>

      {/* 4. 02 // SERVICES — 3 PILLARS (#F2EDE2 + GLASS ZONE 4) */}
      <section className="relative bg-[#F2EDE2] border-y border-[#E6E0D4] py-24 md:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[360px] rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(181, 77, 40, 0.2), rgba(212, 185, 150, 0.25) 55%, transparent 78%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
              02 // SERVICES
            </span>
            <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
              One studio.{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                Three ways
              </span>{' '}
              to grow your business.
            </SplitHeadline>
          </div>

          {/* 3 Glassmorphic Pillar Cards (BUILD flagship 1.4fr widest + taller emphasis on desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr] gap-5 sm:gap-6 items-stretch">
            {SITE_CONFIG.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className={`rounded-2xl bg-white/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                  pillar.featured
                    ? 'lg:min-h-[430px] border-2 border-[#B54D28] shadow-[0_24px_60px_-20px_rgba(181,77,40,0.2)]'
                    : 'border border-[#E6E0D4] hover:border-[#B54D28]/45 hover:shadow-[0_18px_44px_-15px_rgba(22,21,19,0.08)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.18em] px-3 py-1 rounded-full font-medium ${
                        pillar.featured
                          ? 'bg-[#B54D28] text-[#FAF8F3]'
                          : 'bg-[#FAF8F3] border border-[#E6E0D4] text-[#161513]'
                      }`}
                    >
                      {pillar.label}
                    </span>
                    {pillar.featured && (
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B54D28] font-medium">
                        Flagship Pillar
                      </span>
                    )}
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#161513] mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#66615A] leading-relaxed mb-6">
                    {pillar.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/80 border border-[#E6E0D4] text-[#66615A]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={pillar.href}
                  className={`group inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-full text-base font-semibold transition-colors duration-200 ${
                    pillar.featured
                      ? 'bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3]'
                      : 'bg-white hover:bg-[#FAF8F3] border border-[#E6E0D4] hover:border-[#161513]/40 text-[#161513]'
                  }`}
                >
                  <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                    {pillar.ctaLabel}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#161513] hover:text-[#B54D28] transition-colors duration-200 min-h-[44px]"
            >
              <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                Not sure which one you need? Tell me what you&apos;re building →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 03 // PHILOSOPHY (#0B0F0D DARK OBSIDIAN + GLASS ZONE 5 + CSS/SVG SCULPTURES) */}
      <section className="relative bg-[#0B0F0D] text-[#FAF8F3] py-24 md:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/6 w-[560px] h-[380px] rounded-full blur-3xl opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(18, 60, 45, 0.72), rgba(181, 77, 40, 0.28) 55%, transparent 78%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block mb-2.5">
                03 // PHILOSOPHY
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#FAF8F3] mb-4">
                Most websites look good and{' '}
                <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                  sell nothing.
                </span>
              </SplitHeadline>
              <p className="font-body-fluid text-[#A3ABA7] max-w-lg">
                Agencies chase awards. I chase enquiries. Every page has one job: move a stranger
                one step closer to becoming your customer.
              </p>
            </div>

            <div className="lg:col-span-6">
              <PhilosophyGlassSculpture />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.philosophyCards.map((card) => (
              <div
                key={card.number}
                className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-6 flex flex-col justify-between gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996]">
                  {card.number}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-bold text-[#FAF8F3] mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#A3ABA7] leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="font-serif italic text-lg sm:text-xl text-[#D4B996] text-center">
            Less decoration. More conversion.
          </p>
        </div>
      </section>

      {/* 6. 04 // PROCESS (#FAF8F3 WITH FRAMER MOTION useScroll DOCKED PROGRESS BAR) */}
      <section ref={processSectionRef} className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32">
        <div className="mb-12 max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
            04 // PROCESS
          </span>
          <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
            Four steps.{' '}
            <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
              No surprises.
            </span>
          </SplitHeadline>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6E0D4] lg:border-t-0 overflow-hidden">
          <div aria-hidden="true" className="hidden lg:block h-[2px] w-full bg-[#E6E0D4]">
            <ProcessScrollBar targetRef={processSectionRef} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E0D4]">
            {SITE_CONFIG.processSteps.map((step) => (
              <div key={step.num} className="p-6 sm:p-7 space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium block">
                  {step.num}
                </span>
                <h3 className="font-sans text-lg font-bold text-[#161513]">{step.title}</h3>
                <p className="text-sm text-[#66615A] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
          >
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">
              Start with a Free Call →
            </span>
          </Link>
        </div>
      </section>

      {/* 7. 05 // STUDIO STRIP — WHO YOU'LL WORK WITH (#F2EDE2) */}
      <section className="bg-[#F2EDE2] border-y border-[#E6E0D4] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
                05 // WHO YOU&apos;LL WORK WITH
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513] mb-4">
                No account managers. Just the person{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  building your project.
                </span>
              </SplitHeadline>
              <p className="font-body-fluid text-[#66615A] max-w-xl">
                JUNXION is founder-led. When you message, you reach the person who designs and
                builds your project. Decisions are faster and feedback doesn&apos;t get lost.
              </p>
            </div>

            <Link
              to="/studio"
              className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
            >
              <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                Meet the Founder →
              </span>
            </Link>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative rounded-2xl bg-white border border-[#E6E0D4] p-3 shadow-[0_20px_50px_-15px_rgba(22,21,19,0.12)] max-w-[340px] w-full">
              <div className="rounded-xl overflow-hidden border border-[#E6E0D4] aspect-[3/4] bg-[#0B0F0D]">
                <img
                  src="/images/founder-mohid.png"
                  alt="Mohid, founder of JUNXION Digital Studio"
                  width={377}
                  height={512}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between gap-2">
                <span className="font-sans text-sm font-bold text-[#161513]">Mohid · Founder</span>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#66615A]">
                  Founder-Led
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHO IT'S FOR (#FAF8F3 — UNIFORM WHITE SURFACES & BORDERS) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/40">
            <h2 className="font-sans text-2xl font-bold text-[#161513] mb-6">A good fit if…</h2>
            <ul className="space-y-4">
              {SITE_CONFIG.fitList.goodFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#161513]">
                  <span className="w-6 h-6 rounded-full bg-[#F2EDE2] text-[#B54D28] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B54D28]/40">
            <h2 className="font-sans text-2xl font-bold text-[#161513] mb-6">
              Probably not a fit if…
            </h2>
            <ul className="space-y-4">
              {SITE_CONFIG.fitList.notAFit.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#66615A]">
                  <span className="w-6 h-6 rounded-full bg-[#FAF8F3] border border-[#E6E0D4] text-[#66615A] flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. FAQ (#F2EDE2 — 2-COLUMN SPLIT + 7-QUESTION ACCORDION) */}
      <section className="bg-[#F2EDE2] border-y border-[#E6E0D4] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-2.5">
                06 // FAQ
              </span>
              <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
                Before you reach out.
              </SplitHeadline>
            </div>

            <div className="rounded-2xl bg-[#0B0F0D] text-[#FAF8F3] p-6 space-y-4 border border-white/10">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block">
                DIRECT FOUNDER ACCESS
              </span>
              <h3 className="font-sans text-lg font-bold">Have a quick question first?</h3>
              <p className="text-sm text-[#A3ABA7] leading-relaxed">
                Reach out directly and get honest clarity on timeline, fit, or scope within 24
                hours.
              </p>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-base font-semibold text-[#FAF8F3] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>Message on WhatsApp</span>
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-base font-semibold text-[#FAF8F3] transition-colors duration-200"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E6E0D4] divide-y divide-[#E6E0D4] px-6 sm:px-8">
            {SITE_CONFIG.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `home-faq-panel-${idx}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-sans text-sm sm:text-base font-semibold text-[#161513] hover:text-[#B54D28] transition-colors min-h-[56px]"
                  >
                    <span>{item.q}</span>
                    <span className="shrink-0 text-[#B54D28]">
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={1.75} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: JUNXION_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-[#66615A] leading-relaxed pr-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA (#FAF8F3 BAND CONTAINING FLOATING DARK GLASS CARD — GLASS ZONE 6) */}
      <section className="bg-[#FAF8F3] py-24 md:py-32 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] px-6 py-16 sm:px-14 sm:py-20 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 70% at 25% 15%, rgba(18, 60, 45, 0.55), transparent 65%), radial-gradient(60% 70% at 80% 85%, rgba(181, 77, 40, 0.45), transparent 65%)',
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-8 sm:p-10">
              <SplitHeadline as="h2" className="font-section-h2 text-[#FAF8F3] mb-4">
                Ready for a website that works{' '}
                <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                  as hard as you do?
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-[#A3ABA7] max-w-xl mx-auto mb-8">
                Tell me what you&apos;re building. You&apos;ll hear back within 24 hours with
                honest next steps, even if that means I&apos;m not the right fit.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
