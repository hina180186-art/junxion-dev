import { useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Dumbbell,
  MessageCircle,
  Rocket,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import { SeoHead, DEFAULT_SEO_TITLE, DEFAULT_SEO_DESCRIPTION } from '../components/SeoHead';
import {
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
  'AI ADS THAT STOP THE SCROLL',
  'WHATSAPP SYSTEMS THAT WORK 24/7',
];

interface IndustryCardData {
  num: string;
  title: string;
  summary: string;
  deliverables: [string, string, string];
  tags: string[];
  icon: typeof Stethoscope;
  previewType: 'clinic' | 'gym' | 'restaurant' | 'retail' | 'realestate' | 'startup';
}

const INDUSTRIES: IndustryCardData[] = [
  {
    num: '01',
    title: 'Clinics & Healthcare',
    summary: 'Built for patient trust, clear service discovery, and effortless appointment scheduling.',
    deliverables: [
      'Trust-first treatment pages',
      'Instant patient booking flow',
      'Local Google Map Pack SEO',
    ],
    tags: ['Patient Booking', 'Local SEO'],
    icon: Stethoscope,
    previewType: 'clinic',
  },
  {
    num: '02',
    title: 'Gyms & Fitness Studios',
    summary: 'Structured to turn local browsers into recurring members and booked trial sessions.',
    deliverables: [
      'High-converting membership funnels',
      'Interactive class schedules',
      'Automated WhatsApp trial follow-up',
    ],
    tags: ['Trial Capture', 'Schedules'],
    icon: Dumbbell,
    previewType: 'gym',
  },
  {
    num: '03',
    title: 'Restaurants & Hospitality',
    summary: 'Atmosphere-driven digital presence paired with direct reservations and mobile menus.',
    deliverables: [
      'Editorial brand storytelling',
      'Mobile-first digital menus',
      'Direct table & event booking',
    ],
    tags: ['Direct Tables', 'Digital Menus'],
    icon: Utensils,
    previewType: 'restaurant',
  },
  {
    num: '04',
    title: 'Retail & E-Commerce',
    summary: 'Fast custom storefronts backed by visual ad creative built to move inventory.',
    deliverables: [
      'Fast custom storefronts',
      'Attention-grabbing AI product ads',
      'Automated order status alerts',
    ],
    tags: ['Storefronts', 'AI Product Ads'],
    icon: ShoppingBag,
    previewType: 'retail',
  },
  {
    num: '05',
    title: 'Real Estate & Property',
    summary: 'Showcase developments cleanly while filtering serious buyers before a call.',
    deliverables: [
      'Interactive property showcases',
      'Automated buyer budget filtering',
      'Direct viewing scheduler',
    ],
    tags: ['Lead Filtering', 'Viewings'],
    icon: Building2,
    previewType: 'realestate',
  },
  {
    num: '06',
    title: 'Startups & B2B',
    summary: 'From launch-ready marketing sites to custom portals and internal web applications.',
    deliverables: [
      'Custom web apps & MVPs',
      'Clean customer portals',
      'Conversion-engineered launch sites',
    ],
    tags: ['Web Apps', 'Portals'],
    icon: Rocket,
    previewType: 'startup',
  },
];

function IndustryMiniPreview({ type }: { type: IndustryCardData['previewType'] }) {
  switch (type) {
    case 'clinic':
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#66615A]">
            <span className="inline-flex items-center gap-1 text-[#123C2D]">
              <Calendar className="h-3 w-3" /> Next Slot: 11:30 AM
            </span>
            <span className="rounded-full bg-[#E6F0EC] px-2 py-0.5 text-[#123C2D]">Confirmed</span>
          </div>
          <div className="mt-2 rounded-lg bg-white border border-[#E6E0D4] px-2.5 py-1.5 text-[11px] text-[#161513] flex items-center justify-between">
            <span>WhatsApp reminder scheduled</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          </div>
        </div>
      );

    case 'gym':
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-[#66615A]">MEMBERSHIP TIERS</span>
            <span className="rounded-full bg-[#B54D28]/10 px-2 py-0.5 text-[#9A3F1F] font-semibold">
              Free Trial Pass
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5">
            <div className="flex-1 rounded-lg bg-white border border-[#E6E0D4] px-2 py-1 text-[10px] font-semibold text-[#161513]">
              Monthly Plan
            </div>
            <div className="rounded-lg bg-[#B54D28] px-2.5 py-1 text-[10px] font-semibold text-white">
              Claim Pass →
            </div>
          </div>
        </div>
      );

    case 'restaurant':
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#66615A]">
            <span>TABLE RESERVATION</span>
            <span className="text-[#9A3F1F]">Direct Booking</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-[10px] font-medium">
            <span className="rounded bg-white border border-[#E6E0D4] px-2 py-1 text-center text-[#161513]">
              2 Guests
            </span>
            <span className="rounded bg-white border border-[#E6E0D4] px-2 py-1 text-center text-[#161513]">
              8:00 PM
            </span>
            <span className="rounded bg-[#0B0F0D] px-2 py-1 text-center text-[#FAF8F3]">
              Menu ↗
            </span>
          </div>
        </div>
      );

    case 'retail':
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="inline-flex items-center gap-1 text-[#9A3F1F]">
              <Sparkles className="h-3 w-3" /> AI AD HOOK
            </span>
            <span className="text-[#66615A]">Order Alert Active</span>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-white border border-[#E6E0D4] px-2.5 py-1.5 text-[11px]">
            <span className="font-semibold text-[#161513]">Fast Checkout · Express UI</span>
            <span className="font-mono text-[10px] text-[#123C2D]">4:5 + 9:16</span>
          </div>
        </div>
      );

    case 'realestate':
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#66615A]">
            <span>PROPERTY FILTER</span>
            <span className="text-[#123C2D]">Buyer Qualified</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
            <span className="rounded-full bg-white border border-[#E6E0D4] px-2.5 py-0.5 text-[#161513]">
              3+ Beds
            </span>
            <span className="rounded-full bg-white border border-[#E6E0D4] px-2.5 py-0.5 text-[#161513]">
              Budget Verified
            </span>
            <span className="rounded-full bg-[#E6F0EC] px-2.5 py-0.5 font-mono text-[#123C2D]">
              Book Tour
            </span>
          </div>
        </div>
      );

    case 'startup':
    default:
      return (
        <div className="rounded-xl border border-[#E6E0D4] bg-[#FAF8F3] p-3">
          <div className="flex items-center justify-between text-[10px] font-mono text-[#66615A]">
            <span>PORTAL ONBOARDING</span>
            <span className="text-[#9A3F1F]">MVP Ready</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-2 flex-1 rounded-full bg-[#E6E0D4] overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-[#123C2D]" />
            </div>
            <span className="font-mono text-[10px] font-semibold text-[#161513]">Step 3/4</span>
          </div>
        </div>
      );
  }
}

const TEAM_DISCIPLINES = [
  { role: 'Brand & UI Systems', detail: 'Visual identity & interface direction' },
  { role: 'Full-Stack Engineering', detail: 'Custom React, apps & edge code' },
  { role: 'AI & Growth Systems', detail: 'SEO, AI ads & WhatsApp bots' },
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
      'You work directly with founder Mohid from discovery through launch, backed by JUNXION’s specialized design, engineering, and growth collaborators where needed. There are no account managers translating your feedback.',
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
  const spotlightBg = useMotionTemplate`radial-gradient(580px circle at ${spotlightX}% ${spotlightY}%, rgba(181, 77, 40, 0.09), rgba(18, 60, 45, 0.06) 45%, transparent 75%)`;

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

      {/* SECTION 1: KINETIC 3D GLASSMORPHIC HERO */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="bg-architectural-grid relative overflow-x-clip pb-16 pt-10 md:pb-24 md:pt-14"
      >
        {/* Slow-Drifting Deep Emerald & Burnt Terracotta Ambient Glows */}
        {!reducedMotion ? (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 32, -18, 0], y: [0, -24, 18, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-24 -left-16 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.12),transparent_70%)] blur-3xl"
            />
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, -28, 22, 0], y: [0, 26, -16, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-24 right-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.10),transparent_70%)] blur-3xl"
            />
          </>
        ) : null}

        {isDesktopPointer && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: spotlightBg }}
          />
        )}

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.96fr] lg:gap-10">
            {/* Left Staggered Copy (52%) */}
            <div className="max-w-2xl">
              <Reveal immediate y={14}>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E0D4] bg-white/85 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#123C2D]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-[#66615A]">
                    FOUNDER-LED DIGITAL STUDIO · WEB / APPS / AI SYSTEMS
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
                <p className="mt-3 text-sm font-medium text-[#161513]/85">
                  Built for clinics, gyms, restaurants, retail shops, real estate, and B2B startups.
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

                  <a
                    href="#capabilities"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E6E0D4] bg-white/80 px-6 py-3 text-sm font-semibold text-[#161513] backdrop-blur-md transition-colors hover:border-[#161513]/30 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161513]"
                  >
                    <span>Explore Capabilities</span>
                    <ArrowUpRight className="h-4 w-4 text-[#66615A]" />
                  </a>
                </div>
              </Reveal>

              <Reveal immediate delay={0.3}>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#66615A]">
                  REPLY WITHIN 24 HOURS · FIXED WRITTEN SCOPE BEFORE WORK STARTS
                </p>
              </Reveal>
            </div>

            {/* Right True 3D Multi-Plane Interactive Stage (48%) */}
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

      {/* SECTION 4: ARCHITECTURAL INDUSTRY SYSTEM CARDS (#FAF8F3) */}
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
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <RevealItem key={ind.num}>
                  <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#E6E0D4] bg-white/80 p-6 shadow-[0_20px_50px_rgba(11,15,13,0.04)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B54D28]/35 hover:bg-white hover:shadow-[0_24px_60px_-15px_rgba(11,15,13,0.09)]">
                    {/* Top Terracotta Accent Line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#B54D28] transition-transform duration-300 group-hover:scale-x-100"
                    />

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
                      <p className="mt-2 text-sm leading-[1.6] text-[#66615A]">{ind.summary}</p>

                      {/* Mini Vector Workflow Preview Strip */}
                      <div className="mt-4">
                        <IndustryMiniPreview type={ind.previewType} />
                      </div>

                      {/* 3 Concrete Deliverable Bullets */}
                      <ul className="mt-4 space-y-2 border-t border-[#E6E0D4]/75 pt-4">
                        {ind.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-[#161513]/90"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B54D28]"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 pt-3 border-t border-[#E6E0D4]/60">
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

      {/* SECTION 5: ENHANCED SCROLL-DRIVEN HORIZONTAL TIMELINE (#0B0F0D) */}
      <ProcessTimeline />

      {/* SECTION 6: LEADERSHIP & TEAM — CLEAN SINGLE-FRAME ALIGNMENT (#F2EDE2) */}
      <section
        aria-label="Founder and studio team"
        className="border-y border-[#E6E0D4] bg-[#F2EDE2] py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column (5 cols): Editorial Arch Portrait + Champagne Hairline Frame & Glass Caption Pill */}
            <Reveal className="lg:col-span-5">
              <div className="mx-auto max-w-[380px] lg:mx-0">
                <div className="relative overflow-hidden rounded-t-full rounded-b-[28px] border border-[#D4B996]/70 bg-[#0B0F0D] p-2.5 shadow-[0_24px_60px_-15px_rgba(11,15,13,0.18)]">
                  <div className="relative overflow-hidden rounded-t-full rounded-b-[22px]">
                    <img
                      src="/images/founder-mohid.png"
                      alt="Mr. Mohid, Founder of JUNXION Digital Studio"
                      width={377}
                      height={512}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[#FAF8F3] backdrop-blur-md">
                    <div className="text-xs sm:text-sm font-semibold">
                      Mr. Mohid <span className="text-[#D4B996]">·</span>{' '}
                      <span className="font-normal text-[#FAF8F3]/85">
                        Founder &amp; Lead Architect
                      </span>
                    </div>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column (7 cols): Story + Integrated Studio Team Disciplines Row */}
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
                  Mr. Mohid leads strategy, architecture, and direct communication on every build
                  while collaborating with JUNXION&apos;s specialized design, engineering, and
                  growth team—so you get senior accountability from first call to launch.
                </p>
              </Reveal>

              {/* Integrated Studio Team Disciplines Row (3 Compact Horizontal Glass Mini-Cards) */}
              <Reveal delay={0.16}>
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {TEAM_DISCIPLINES.map((disc) => (
                    <div
                      key={disc.role}
                      className="rounded-2xl border border-white/90 bg-white/75 p-4 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(11,15,13,0.06)]"
                    >
                      <div className="text-sm font-bold text-[#161513]">{disc.role}</div>
                      <div className="mt-1 text-xs leading-relaxed text-[#66615A]">
                        {disc.detail}
                      </div>
                    </div>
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

      {/* SECTION 7: STICKY QUICK-CHAT + PROMINENT ANIMATED FAQS (#FAF8F3) */}
      <section aria-label="Frequently asked questions" className="overflow-x-clip bg-[#FAF8F3] py-20 md:py-24">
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

              {/* Compact Dark Quick-Chat Card */}
              <Reveal delay={0.16}>
                <div className="mt-7 rounded-2xl border border-white/10 bg-[#0B0F0D] p-6 text-[#FAF8F3] shadow-[0_20px_50px_-15px_rgba(11,15,13,0.3)]">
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

            {/* 8-Col Prominent 20px+ Animated FAQs */}
            <div className="space-y-3.5 lg:col-span-8">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.num}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-[#161513]/20 bg-white shadow-[0_14px_34px_-12px_rgba(11,15,13,0.06)]'
                        : 'border-[#E6E0D4] bg-white/75 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[#B54D28]">
                          {faq.num}
                        </span>
                        <span className="text-[19px] font-bold leading-snug tracking-tight text-[#161513] sm:text-[21px]">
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
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 320, damping: 32 }
                          }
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

      {/* SECTION 8: COMPACT GLASSMORPHIC DARK FINAL CTA (SHORT & PUNCHY) */}
      <section aria-label="Start a project call to action" className="bg-[#FAF8F3] pb-16 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0B0F0D] px-7 py-10 text-[#FAF8F3] shadow-[0_28px_70px_-20px_rgba(11,15,13,0.45)] md:px-12 md:py-12">
            {/* Ambient Emerald & Terracotta Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.65),transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.35),transparent_70%)] blur-2xl"
            />

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              {/* Left Compact Copy */}
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4B996]">
                  READY WHEN YOU ARE
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] leading-[1.12] text-[#FAF8F3] sm:text-3xl lg:text-[36px]">
                  <span>Ready for a digital presence that works as </span>
                  <span className="font-serif font-normal italic text-[#D4B996] lg:whitespace-nowrap">
                    hard as you do?
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A3ABA7] sm:text-base">
                  Share your project goals and receive a written scope, timeline, and fixed quote
                  directly from the founder.
                </p>
              </div>

              {/* Right Shrink-0 CTA Buttons */}
              <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
                <Link
                  to="/contact"
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#B54D28] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(181,77,40,0.5)] transition-colors hover:bg-[#9E3F1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B54D28]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                {whatsappCtaUrl && (
                  <a
                    href={whatsappCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D4B996]" />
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
