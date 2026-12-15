import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Dumbbell,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import {
  JUNXION_EASE,
  Reveal,
  RevealItem,
  TextReveal,
  useDesktopFinePointer,
  useReducedMotion,
} from '../components/MotionPrimitives';
import { HeroInteractiveStage } from '../components/home/HeroInteractiveStage';
import { CapabilitiesShowcase } from '../components/home/CapabilitiesShowcase';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { getWhatsappUrl } from '../config/site';

const MARQUEE_ITEMS = [
  'WEBSITES THAT CONVERT',
  'CUSTOM WEB & MOBILE APPS',
  'SEO THAT DOMINATES SEARCH',
  'AI ADS THAT CAPTURE ATTENTION',
  'WHATSAPP SYSTEMS THAT WORK 24/7',
];

const INDUSTRIES = [
  {
    num: '01',
    title: 'Clinics & Healthcare',
    summary: 'Patient booking flows, clear service pages, and local search visibility built for trust.',
    tags: ['Online Booking', 'Patient Intake'],
    icon: Stethoscope,
  },
  {
    num: '02',
    title: 'Gyms & Fitness Studios',
    summary: 'Membership conversion pages, schedule displays, and instant WhatsApp trial capture.',
    tags: ['Trial Leads', 'Class Schedules'],
    icon: Dumbbell,
  },
  {
    num: '03',
    title: 'Restaurants & Hospitality',
    summary: 'Atmospheric digital menus and direct reservation journeys without heavy third-party fees.',
    tags: ['Direct Booking', 'Mobile Menus'],
    icon: Utensils,
  },
  {
    num: '04',
    title: 'Retail & E-Commerce',
    summary: 'Fast product storefronts, visual ad creative, and streamlined checkout architecture.',
    tags: ['Fast Storefronts', 'AI Visuals'],
    icon: ShoppingBag,
  },
  {
    num: '05',
    title: 'Real Estate & Property',
    summary: 'Property showcases paired with automated buyer qualification and scheduled viewings.',
    tags: ['Lead Filtering', 'WhatsApp Routing'],
    icon: Building2,
  },
  {
    num: '06',
    title: 'Startups & B2B',
    summary: 'Focused launch sites, custom client portals, and operational dashboards engineered for scale.',
    tags: ['Web Apps', 'Clean Architecture'],
    icon: Rocket,
  },
];

const TEAM_DISCIPLINES = [
  { role: 'Brand & UI Systems', detail: 'Typography, color tokens & interface direction' },
  { role: 'Full-Stack Engineering', detail: 'React, TypeScript, Next.js & API integrations' },
  { role: 'AI & WhatsApp Workflows', detail: 'Automated lead qualification & ad creative' },
];

const FAQS = [
  {
    num: '01',
    question: 'How long does a typical project take?',
    answer:
      'Focused landing pages ship in 1 to 2 weeks. Multi-page business websites typically take 3 to 5 weeks. Custom web applications, portals, and WhatsApp automation systems are scoped individually with clear milestone dates before we start.',
  },
  {
    num: '02',
    question: 'Who actually designs and builds my project?',
    answer:
      'You work directly with founder Mohid from discovery through launch, backed by dedicated design and engineering specialists where needed. There are no layers of account managers translating your feedback.',
  },
  {
    num: '03',
    question: 'Do you use WordPress templates or custom code?',
    answer:
      'Custom design and clean modern code built with React, TypeScript, Next.js, and Tailwind CSS—no heavy templates or bloated third-party page builders slowing down your visitors.',
  },
  {
    num: '04',
    question: 'How do pricing and scoping work?',
    answer:
      'Every project is custom-quoted after a brief discovery call. Before any work begins, you receive a written scope detailing deliverables, timeline checkpoints, and a fixed price.',
  },
  {
    num: '05',
    question: 'Can you handle branding, copy, and AI ad visuals together?',
    answer:
      'Yes. Visual identity, clear conversion copy, product visuals, and ad creative can all be scoped alongside your website or app so every customer touchpoint aligns.',
  },
  {
    num: '06',
    question: 'What happens after launch?',
    answer:
      'Once live on your domain, you receive 100% ownership of the codebase, design assets, and walkthrough documentation, plus optional ongoing improvements as your business grows.',
  },
];

export function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useDesktopFinePointer();

  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(45);
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${spotlightX}% ${spotlightY}%, rgba(181, 77, 40, 0.08), rgba(18, 60, 45, 0.05) 45%, transparent 75%)`;

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!isDesktopPointer || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotlightX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotlightY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const whatsappDirectUrl = getWhatsappUrl(
    'Hi Mohid, I have a question about a project for JUNXION Digital Studio.'
  );
  const whatsappCtaUrl = getWhatsappUrl(
    'Hi Mohid, I would like to discuss building a project with JUNXION.'
  );

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title={DEFAULT_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        canonicalPath="/"
      />

      {/* SECTION 1: KINETIC 3D GLASS HERO */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="bg-architectural-grid relative overflow-x-clip pb-16 pt-10 md:pb-24 md:pt-16"
      >
        {isDesktopPointer && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: spotlightBg }}
          />
        )}

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.95fr] lg:gap-10">
            {/* Left Staggered Editorial Copy (55%) */}
            <div className="max-w-2xl">
              <Reveal immediate y={14}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E0D4] bg-white/80 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#123C2D]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#66615A]">
                    FOUNDER-LED DIGITAL STUDIO
                  </span>
                </div>
              </Reveal>

              <TextReveal
                as="h1"
                immediate
                className="font-display-hero mt-6 font-extrabold text-[#161513]"
              >
                <span>Websites and systems</span>
                <br className="hidden lg:block" />
                <span> that turn visitors into </span>
                <span className="font-serif font-normal italic text-[#B54D28] lg:whitespace-nowrap">
                  customers.
                </span>
              </TextReveal>

              <Reveal immediate delay={0.12}>
                <p className="font-body-fluid mt-5 max-w-xl text-[#66615A]">
                  Custom websites, web apps, SEO, AI ad creative, branding, and WhatsApp automation
                  built directly with the founder. No agency handoffs or bloated templates.
                </p>
              </Reveal>

              <Reveal immediate delay={0.18}>
                <p className="mt-3 text-sm font-medium text-[#161513]/80">
                  Built for clinics, gyms, restaurants, retail shops, real estate teams, and B2B
                  startups.
                </p>
              </Reveal>

              <Reveal immediate delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B54D28] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(181,77,40,0.45)] transition-all hover:bg-[#9E3F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54D28]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E6E0D4] bg-white/85 px-6 py-3 text-sm font-semibold text-[#161513] backdrop-blur-md transition-colors hover:border-[#161513]/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161513]"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowUpRight className="h-4 w-4 text-[#66615A]" />
                  </Link>
                </div>
              </Reveal>

              <Reveal immediate delay={0.3}>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#66615A]">
                  Reply within 24 hours · Fixed written scope before work starts
                </p>
              </Reveal>
            </div>

            {/* Right Interactive 3D Glass Stage (45%) */}
            <Reveal immediate delay={0.16} y={22}>
              <HeroInteractiveStage />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: DARK KINETIC MARQUEE STRIP */}
      <section
        aria-label="Core studio focus areas"
        className="overflow-hidden border-y border-white/10 bg-[#0B0F0D] py-4 text-[#FAF8F3]"
      >
        <div className="animate-junxion-marquee flex w-max items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIndex}-${item}`} className="flex items-center gap-8">
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FAF8F3]/90">
                    {item}
                  </span>
                  <span className="text-sm text-[#D4B996]" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE CAPABILITIES SHOWCASE (#F2EDE2) */}
      <CapabilitiesShowcase />

      {/* SECTION 4: INDUSTRIES & CONVERSION IMPACT (#FAF8F3) */}
      <section aria-label="Industries we power" className="bg-[#FAF8F3] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Reveal>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#B54D28]">
                  02 // WHO WE POWER
                </p>
              </Reveal>
              <TextReveal as="h2" className="font-section-h2 mt-4 font-bold text-[#161513]">
                <span>Built for businesses ready to </span>
                <span className="font-serif font-normal italic text-[#B54D28] lg:whitespace-nowrap">
                  grow seriously.
                </span>
              </TextReveal>
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-[1.65] text-[#66615A] sm:text-base">
                Every industry converts differently. We adapt page hierarchy, booking flows, and
                automation around how your buyers actually decide.
              </p>
            </Reveal>
          </div>

          <Reveal
            staggerChildren={0.07}
            className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <RevealItem key={ind.num}>
                  <article className="group flex h-full flex-col justify-between rounded-[24px] border border-[#E6E0D4] bg-white/75 p-6 shadow-[0_20px_50px_rgba(11,15,13,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B54D28]/35 hover:bg-white hover:shadow-[0_24px_60px_-15px_rgba(11,15,13,0.09)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E6E0D4] bg-[#FAF8F3] text-[#161513] transition-colors group-hover:border-[#B54D28]/30 group-hover:bg-[#B54D28]/10 group-hover:text-[#B54D28]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#66615A]">
                          {ind.num}
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl font-bold tracking-tight text-[#161513]">
                        {ind.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-[#66615A]">{ind.summary}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E6E0D4]/80 pt-4">
                      {ind.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E6E0D4] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] text-[#66615A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: SCROLL-TRIGGERED HORIZONTAL PROCESS (#0B0F0D) */}
      <ProcessTimeline />

      {/* SECTION 6: LEADERSHIP & STUDIO TEAM (#F2EDE2) */}
      <section
        aria-label="Founder and studio team"
        className="border-y border-[#E6E0D4] bg-[#F2EDE2] py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Arched Portrait + Offset Frosted Team Card */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-[380px] lg:mx-0">
                <div className="relative overflow-hidden rounded-t-full rounded-b-[28px] border border-[#E6E0D4] bg-[#0B0F0D] p-2 shadow-[0_24px_60px_-15px_rgba(11,15,13,0.18)]">
                  <div className="overflow-hidden rounded-t-full rounded-b-[22px]">
                    <img
                      src="/images/founder-mohid.png"
                      alt="Mohid, Founder of JUNXION Digital Studio"
                      width={377}
                      height={512}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 text-[#FAF8F3]">
                    <div>
                      <div className="text-sm font-bold">Mr. Mohid</div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B996]">
                        Founder &amp; Lead Architect
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#123C2D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E6F0EC]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                      Active
                    </span>
                  </div>
                </div>

                {/* Offset Frosted-Glass Team Specialization Card */}
                <div className="relative z-10 mt-4 rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_20px_50px_rgba(11,15,13,0.10)] backdrop-blur-xl sm:ml-10 sm:w-[calc(100%-2.5rem)]">
                  <div className="flex items-center justify-between border-b border-[#E6E0D4] pb-2.5">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[#9A3F1F]" aria-hidden="true" />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#161513]">
                        Studio Team
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#66615A]">3 Disciplines</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {TEAM_DISCIPLINES.map((item) => (
                      <div key={item.role}>
                        <div className="text-xs font-bold text-[#161513]">{item.role}</div>
                        <div className="text-[11px] text-[#66615A]">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Copy & Trust Indicators */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#9A3F1F]">
                  04 // LEADERSHIP &amp; TEAM
                </p>
              </Reveal>

              <TextReveal as="h2" className="font-section-h2 mt-4 font-bold text-[#161513]">
                <span>Founder-led precision. Backed by a </span>
                <span className="font-serif font-normal italic text-[#9A3F1F] lg:whitespace-nowrap">
                  dedicated team.
                </span>
              </TextReveal>

              <Reveal delay={0.1}>
                <p className="font-body-fluid mt-5 max-w-2xl text-[#66615A]">
                  Traditional agencies sell you with a senior pitch, then pass your project down a
                  chain of junior coordinators. At JUNXION, Mr. Mohid stays directly accountable for
                  architecture, UX, and launch alongside focused design and engineering specialists.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {[
                    'Direct Founder Access',
                    'Custom Design & Clean Code',
                    'Fixed Written Scope',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E6E0D4] bg-white px-4 py-2 text-xs font-semibold text-[#161513] shadow-sm"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#123C2D]" aria-hidden="true" />
                      {pill}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-8">
                  <Link
                    to="/studio"
                    className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#161513] px-7 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#B54D28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161513]"
                  >
                    <span>Meet the Full Team &amp; Studio</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: HIGH-CONTRAST UPGRADED FAQS (#FAF8F3) */}
      <section aria-label="Frequently asked questions" className="overflow-x-clip bg-[#FAF8F3] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* 4-Col Sticky Sidebar */}
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <Reveal>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#B54D28]">
                  05 // QUESTIONS
                </p>
              </Reveal>
              <TextReveal as="h2" className="font-section-h2 mt-4 font-bold text-[#161513]">
                <span>Before you </span>
                <span className="font-serif font-normal italic text-[#B54D28] lg:whitespace-nowrap">
                  reach out.
                </span>
              </TextReveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-sm leading-[1.65] text-[#66615A] sm:text-base">
                  Straight answers on timelines, custom engineering, pricing structure, and handover.
                </p>
              </Reveal>

              {/* Dark Quick-Chat Card */}
              <Reveal delay={0.16}>
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B0F0D] p-6 text-[#FAF8F3] shadow-[0_20px_50px_-15px_rgba(11,15,13,0.3)]">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4B996]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    DIRECT LINE
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#FAF8F3]">
                    Have a specific question?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3ABA7]">
                    Send a quick message with what you need built. Expect a clear response within 24
                    hours.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    {whatsappDirectUrl && (
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#B54D28] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F1E]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    )}
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-white/10"
                    >
                      <span>Use Project Brief Form</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* 8-Col Bold Accordion List */}
            <div className="space-y-3.5 lg:col-span-8">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.num}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#161513]/20 bg-white shadow-[0_14px_34px_-12px_rgba(11,15,13,0.06)]'
                        : 'border-[#E6E0D4] bg-white/70 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#B54D28]">
                          {faq.num}
                        </span>
                        <span className="text-base font-bold text-[#161513] sm:text-lg">
                          {faq.question}
                        </span>
                      </div>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                          isOpen
                            ? 'rotate-180 border-[#B54D28]/30 bg-[#B54D28]/10 text-[#B54D28]'
                            : 'border-[#E6E0D4] bg-[#FAF8F3] text-[#161513]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.25, ease: JUNXION_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E6E0D4]/70 px-5 pb-6 pt-4 text-sm leading-[1.7] text-[#66615A] sm:px-7 sm:pl-16 sm:text-base">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: GLASSMORPHIC DARK FINAL CTA */}
      <section aria-label="Start a project call to action" className="bg-[#FAF8F3] pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0B0F0D] px-6 py-16 text-center text-[#FAF8F3] shadow-[0_30px_80px_-20px_rgba(11,15,13,0.45)] sm:px-12 md:py-24">
            {/* Ambient Emerald & Terracotta Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.65),transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.32),transparent_70%)] blur-2xl"
            />

            <div className="relative mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-10 backdrop-blur-xl sm:px-10 sm:py-12">
              <Reveal>
                <p className="font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-[#D4B996]">
                  READY WHEN YOU ARE
                </p>
              </Reveal>

              <TextReveal as="h2" className="font-section-h2 mt-4 font-bold text-[#FAF8F3]">
                <span>Ready for a digital presence that works as </span>
                <span className="font-serif font-normal italic text-[#D4B996] lg:whitespace-nowrap">
                  hard as you do?
                </span>
              </TextReveal>

              <Reveal delay={0.1}>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.65] text-[#A3ABA7] sm:text-base">
                  Share what you are building and receive a clear scope, realistic timeline, and
                  fixed project quote directly from the founder.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B54D28] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(181,77,40,0.5)] transition-colors hover:bg-[#9E3F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54D28]"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  {whatsappCtaUrl && (
                    <a
                      href={whatsappCtaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-7 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 text-[#D4B996]" />
                    </a>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
