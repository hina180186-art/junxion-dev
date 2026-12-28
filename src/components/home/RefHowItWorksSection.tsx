import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import {
  BatteryCharging,
  CheckCircle2,
  Globe,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  Send,
  ShoppingBag,
  Signal,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { JUNXION_EASE, useReducedMotion } from '../MotionPrimitives';

interface FlowStep {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const STEPS: FlowStep[] = [
  {
    num: '01',
    title: 'Found on Google',
    description: 'Customers search for your service and spot your business first.',
    icon: Search,
  },
  {
    num: '02',
    title: 'Opens your website',
    description: 'Loads fast on mobile with clear photos, services, and trust.',
    icon: Globe,
  },
  {
    num: '03',
    title: 'Messages on WhatsApp',
    description: 'One tap opens a pre-filled WhatsApp chat — no confusing forms.',
    icon: MessageCircle,
  },
  {
    num: '04',
    title: 'Orders or books',
    description: 'You receive a clean order or booking ready to confirm.',
    icon: ShoppingBag,
  },
];

function PhoneStepScreen({ stepIdx }: { stepIdx: number }) {
  if (stepIdx === 0) {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 p-3">
        <div className="space-y-2.5">
          {/* Google Search bar */}
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-2 text-[11px] text-pureWhite">
            <Search className="h-3.5 w-3.5 shrink-0 text-electricLime" aria-hidden="true" />
            <span className="truncate">&quot;best clinic near me&quot;</span>
          </div>

          {/* Mini map preview */}
          <div className="relative h-36 overflow-hidden rounded-xl border border-white/10 bg-[#1B2118]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(215,243,106,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(215,243,106,0.18) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-electricLime text-ink shadow-[0_0_18px_rgba(215,243,106,0.8)]">
              <MapPin className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
            </span>
          </div>

          {/* Top local business listing card */}
          <div className="rounded-2xl border border-electricLime/45 bg-white/[0.05] p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-electricLime">
                Top Local Result
              </span>
              <span className="rounded-full bg-[#25D366]/20 px-2 py-0.5 text-[9px] font-semibold text-[#5EE88F]">
                Open now
              </span>
            </div>
            <p className="mt-1.5 font-display text-sm font-bold text-pureWhite">
              Your Business Name
            </p>
            <p className="mt-0.5 text-[10px] text-pureWhite/65">
              Main Boulevard · Gujranwala
            </p>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <span className="inline-flex items-center justify-center gap-1 rounded-full bg-electricLime py-1.5 text-[10px] font-bold text-ink">
                <Globe className="h-3 w-3" aria-hidden="true" />
                Website
              </span>
              <span className="inline-flex items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.06] py-1.5 text-[10px] font-semibold text-pureWhite">
                <Navigation className="h-3 w-3 text-electricLime" aria-hidden="true" />
                Directions
              </span>
            </div>
          </div>

          {/* Secondary faded listing skeleton */}
          <div
            aria-hidden="true"
            className="space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 opacity-55"
          >
            <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
            <div className="h-2 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[10px] text-pureWhite/55">
          <span>Google Search &amp; Maps</span>
          <span className="text-electricLime">Step 01</span>
        </div>
      </div>
    );
  }

  if (stepIdx === 1) {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 p-3">
        <div className="space-y-2.5">
          {/* Dark mini header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-display text-xs font-bold text-pureWhite">
              YourBrand<span className="text-electricLime">.</span>
            </span>
            <span className="rounded-full bg-white/[0.08] px-2 py-0.5 font-mono text-[8px] text-pureWhite/70">
              Menu
            </span>
          </div>

          {/* Clear headline block */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#23261F] to-[#121310] p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-electricLime">
              Fast Mobile Page
            </p>
            <p className="mt-1.5 font-display text-base font-bold leading-tight text-warmCanvas">
              Modern care &amp; easy booking.
            </p>
            <p className="mt-1.5 text-[10px] leading-snug text-pureWhite/65">
              Clear services, real photos, and direct contact.
            </p>
            <div
              aria-hidden="true"
              className="mt-3 h-20 rounded-xl border border-white/[0.08] bg-gradient-to-br from-electricLime/18 via-[#1E2219] to-black/60"
            />
          </div>

          {/* Mini service cards */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Consultation', sub: 'Book slot' },
              { label: 'Full Service', sub: 'View details' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`rounded-xl border p-3 ${
                  i === 0
                    ? 'border-electricLime/35 bg-electricLime/[0.08]'
                    : 'border-white/10 bg-white/[0.04]'
                }`}
              >
                <p className="text-[10px] font-bold text-pureWhite">{s.label}</p>
                <p className="mt-0.5 text-[9px] text-pureWhite/60">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Subtle mobile trust bar */}
          <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[9px] text-pureWhite/60">
            <span>Fast load</span>
            <span className="h-1 w-1 rounded-full bg-electricLime" aria-hidden="true" />
            <span>Mobile ready</span>
          </div>
        </div>

        {/* Bright sticky WhatsApp button */}
        <div className="flex items-center justify-center gap-1.5 rounded-full bg-electricLime py-2.5 text-[11px] font-bold text-ink shadow-[0_0_18px_rgba(215,243,106,0.4)]">
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </div>
      </div>
    );
  }

  if (stepIdx === 2) {
    return (
      <div className="flex h-full flex-col justify-between bg-[#0B141A]">
        {/* Dark green WhatsApp header */}
        <div className="flex items-center gap-2.5 bg-[#1F2C34] px-3 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-electricLime font-display text-[10px] font-bold text-ink">
            JC
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-pureWhite">JUNXION Client</p>
            <p className="text-[9px] text-[#5EE88F]">Online</p>
          </div>
        </div>

        {/* 4 Real timestamped chat bubbles filling tall screen naturally */}
        <div className="flex-1 space-y-2.5 p-3">
          <p className="mx-auto w-fit rounded-full bg-[#182229] px-2.5 py-0.5 font-mono text-[8px] text-pureWhite/55">
            TODAY
          </p>

          <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-[#005C4B] px-2.5 py-2 text-[10px] leading-snug text-pureWhite">
            <p>Hi, I&apos;d like to book an appointment for tomorrow.</p>
            <p className="mt-1 text-right font-mono text-[8px] text-pureWhite/60">11:42 AM</p>
          </div>

          <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-[#202C33] px-2.5 py-2 text-[10px] leading-snug text-pureWhite/95">
            <p>Sure! We have 3:00 PM or 5:30 PM open. Which works?</p>
            <p className="mt-1 text-right font-mono text-[8px] text-pureWhite/55">11:42 AM</p>
          </div>

          <div className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-[#005C4B] px-2.5 py-2 text-[10px] leading-snug text-pureWhite">
            <p>5:30 PM works, thanks!</p>
            <p className="mt-1 text-right font-mono text-[8px] text-pureWhite/60">11:43 AM</p>
          </div>

          <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-[#202C33] px-2.5 py-2 text-[10px] leading-snug text-pureWhite/95">
            <p>Booked for tomorrow at 5:30 PM. We look forward to seeing you!</p>
            <p className="mt-1 text-right font-mono text-[8px] text-pureWhite/55">11:43 AM</p>
          </div>
        </div>

        {/* Bottom message input bar */}
        <div className="flex items-center gap-2 bg-[#1F2C34] px-2.5 py-2">
          <div className="flex-1 rounded-full bg-[#2A3942] px-3 py-1.5 text-[9px] text-pureWhite/50">
            Message
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
            <Send className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-2.5 p-3">
      <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-electricLime/45 bg-electricLime/[0.08] p-4 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electricLime text-ink shadow-[0_0_20px_rgba(215,243,106,0.55)]">
          <CheckCircle2 className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
        </span>
        <p className="mt-3 font-display text-base font-bold text-pureWhite">
          Booking Confirmed ✓
        </p>
        <p className="mt-1 text-[10px] text-pureWhite/70">
          Ready to serve directly from your phone.
        </p>

        <div className="mt-4 w-full space-y-1.5 rounded-xl border border-white/10 bg-ink/80 p-3 text-left text-[10px]">
          <div className="flex justify-between gap-2">
            <span className="text-pureWhite/55">Service</span>
            <span className="font-semibold text-pureWhite">Consultation</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-pureWhite/55">Date</span>
            <span className="font-semibold text-pureWhite">Tomorrow</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-pureWhite/55">Time</span>
            <span className="font-semibold text-electricLime">5:30 PM</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 rounded-full border border-electricLime/35 bg-white/[0.05] py-2 text-[10px] font-semibold text-electricLime">
        <span>Saved to your phone</span>
      </div>
    </div>
  );
}

export function RefHowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 55%', 'end 65%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const idx = Math.floor(clamped * STEPS.length);
    setActiveStep((prev) => (prev === idx ? prev : idx));
  });

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink py-16 text-pureWhite sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-electricLime/[0.09] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
            — How It Works
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-pureWhite/40">
            32°09&apos;N · 74°11&apos;E
          </span>
        </div>

        <h2
          id="how-it-works-heading"
          className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
          style={{ fontSize: 'clamp(1.95rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
        >
          How customers reach you.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Matching Realistic Dark-Titanium Sticky iPhone */}
          <div className="hidden lg:col-span-5 lg:sticky lg:top-24 lg:flex lg:justify-center">
            <div className="relative py-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-electricLime/14 blur-3xl"
              />
              <span className="absolute -right-12 top-5 z-30 rounded-full border border-white/15 bg-ink/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-pureWhite/80 backdrop-blur-md">
                Example
              </span>

              {/* Realistic Tall 3D Dark-Titanium Smartphone (~19.5:9 authentic proportion) */}
              <div
                style={{ transform: 'perspective(1200px) rotateY(7deg) rotateX(1.5deg) rotate(-2deg)' }}
                className="relative h-[558px] w-[270px] rounded-[46px] bg-gradient-to-b from-zinc-400/90 via-zinc-700 to-zinc-500/85 p-[2px] shadow-[-14px_28px_68px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,255,255,0.35)]"
              >
                {/* Physical titanium side buttons — Left (Action + Volume Up/Down) */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-[98px] h-6 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-[142px] h-11 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[3px] top-[198px] h-11 w-[3px] rounded-l-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
                />
                {/* Physical titanium side button — Right (Power) */}
                <span
                  aria-hidden="true"
                  className="absolute -right-[3px] top-[160px] h-16 w-[3px] rounded-r-[2px] bg-gradient-to-b from-zinc-400 to-zinc-700"
                />

                {/* Dark inner titanium bezel ring + OLED display */}
                <div className="h-full w-full rounded-[44px] bg-[#050505] p-[5px] ring-1 ring-inset ring-white/10">
                  <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[39px] bg-[#0e0f0d] text-pureWhite">
                    {/* iOS Status Bar + Dynamic Island */}
                    <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-3 text-[10px] font-semibold text-pureWhite/90">
                      <span className="tabular-nums">9:41</span>
                      <span
                        aria-hidden="true"
                        className="h-[19px] w-[74px] rounded-full bg-black ring-1 ring-white/10"
                      />
                      <span className="flex items-center gap-1 text-pureWhite/85" aria-hidden="true">
                        <Signal className="h-3 w-3" strokeWidth={2.2} />
                        <Wifi className="h-3 w-3" strokeWidth={2.2} />
                        <BatteryCharging className="h-3.5 w-3.5 text-electricLime" strokeWidth={2} />
                      </span>
                    </div>

                    {/* Full-screen crossfading miniature UI */}
                    <div className="min-h-0 flex-1 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeStep}
                          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: reducedMotion ? 0 : 0.22, ease: JUNXION_EASE }}
                          className="h-full"
                        >
                          <PhoneStepScreen stepIdx={activeStep} />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Step dots + home indicator */}
                    <div className="flex shrink-0 flex-col items-center gap-2 bg-[#0e0f0d] pb-2.5 pt-2">
                      <div className="flex items-center gap-1.5">
                        {STEPS.map((s, idx) => (
                          <span
                            key={s.num}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === activeStep ? 'w-6 bg-electricLime' : 'w-1.5 bg-white/25'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="h-1 w-24 rounded-full bg-white/30" aria-hidden="true" />
                    </div>

                    {/* Subtle glass reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-14 -top-10 h-64 w-32 rotate-[24deg] bg-gradient-to-b from-white/[0.09] to-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: 4 Cards where EXACTLY ONE step (activeStep) is highlighted */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-[2px] bg-white/12 sm:left-[23px]"
            />

            <ol className="space-y-4 sm:space-y-5">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === activeStep;

                return (
                  <motion.li
                    key={step.num}
                    initial={reducedMotion ? false : { opacity: 0, y: 42, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.62,
                      delay: reducedMotion ? 0 : idx * 0.09,
                      ease: JUNXION_EASE,
                    }}
                    className="relative pl-12 sm:pl-16"
                  >
                    {/* Circle node: solid #D7F36A ONLY on active step */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-xs font-bold tabular-nums transition-colors duration-300 sm:h-12 sm:w-12 ${
                        isActive
                          ? 'border-electricLime bg-electricLime text-ink shadow-[0_0_20px_rgba(215,243,106,0.75)]'
                          : 'border-white/20 bg-ink text-pureWhite/55'
                      }`}
                    >
                      {step.num}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      onFocus={() => setActiveStep(idx)}
                      aria-pressed={isActive}
                      className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-300 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime ${
                        isActive
                          ? 'border-electricLime/60 bg-electricLime/[0.08] shadow-[0_0_30px_-8px_rgba(215,243,106,0.28)]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isActive
                            ? 'border-electricLime bg-electricLime text-ink'
                            : 'border-white/10 bg-white/[0.05] text-pureWhite/60'
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>

                      <div className="min-w-0">
                        <h3
                          className={`font-display text-lg font-bold tracking-tight sm:text-xl ${
                            isActive ? 'text-pureWhite' : 'text-pureWhite/80'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={`mt-1 text-sm leading-relaxed sm:text-[15px] ${
                            isActive ? 'text-pureWhite/80' : 'text-pureWhite/55'
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
