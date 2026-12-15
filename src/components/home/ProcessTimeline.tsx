import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { Compass, FileText, Code2, Rocket } from 'lucide-react';
import { JUNXION_EASE, Reveal, TextReveal, useReducedMotion } from '../MotionPrimitives';

interface ProcessStep {
  num: string;
  title: string;
  duration: string;
  description: string;
  threshold: number;
  icon: typeof Compass;
}

const STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discover',
    duration: 'Day 1–2',
    description:
      'We inspect your business goals, target buyers, current bottlenecks, and competitors to pinpoint what will actually move the needle.',
    threshold: 0.14,
    icon: Compass,
  },
  {
    num: '02',
    title: 'Define',
    duration: 'Day 3–4',
    description:
      'You receive a clear written scope covering deliverables, technical architecture, timeline checkpoints, and a fixed project quote.',
    threshold: 0.38,
    icon: FileText,
  },
  {
    num: '03',
    title: 'Design & Build',
    duration: 'Weekly Builds',
    description:
      'Custom design, clean production code, and automation workflows built step by step with live preview links for direct feedback.',
    threshold: 0.62,
    icon: Code2,
  },
  {
    num: '04',
    title: 'Launch & Handover',
    duration: 'Go Live',
    description:
      'Full deployment on your domain, speed and mobile checks, walkthrough training, and 100% ownership of your code and assets.',
    threshold: 0.84,
    icon: Rocket,
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [progressValue, setProgressValue] = useState<number>(reducedMotion ? 1 : 0.16);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 45%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const lineScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);
  const sparkLeft = useTransform(smoothProgress, (v) => `${Math.min(100, Math.max(0, v * 100))}%`);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!reducedMotion) {
      setProgressValue(latest);
    }
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Our four-step process"
      className="relative overflow-hidden bg-[#0B0F0D] py-20 text-[#FAF8F3] lg:py-24"
    >
      {/* Multi-layered Emerald (left), Champagne Mist (center), and Terracotta (right) Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.55),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,185,150,0.10),transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-12 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.22),transparent_70%)] blur-2xl"
      />

      {/* Architectural Dot-Matrix Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(250, 248, 243, 0.25) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[#D4B996]">
                03 // THE PROCESS
              </p>
            </Reveal>
            <TextReveal as="h2" className="font-section-h2 mt-3 font-bold text-[#FAF8F3]">
              <span>Four steps. </span>
              <span className="font-serif font-normal italic text-[#D4B996] lg:whitespace-nowrap">
                No surprises.
              </span>
            </TextReveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#A3ABA7] sm:text-base">
              Fixed milestones, regular live preview links, and direct founder accountability from
              first brief to handover.
            </p>
          </Reveal>
        </div>

        {/* Desktop Scroll-Triggered Horizontal Beam */}
        <div className="relative mt-10 hidden lg:block" aria-hidden="true">
          <div className="h-[2px] w-full rounded-full bg-white/10" />
          <motion.div
            className="absolute left-0 top-0 h-[2px] w-full origin-left rounded-full bg-gradient-to-r from-[#B54D28] via-[#D4B996] to-[#B54D28]"
            style={{ scaleX: reducedMotion ? 1 : lineScaleX }}
          />
          {!reducedMotion && (
            <motion.div
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4B996] ring-4 ring-[#B54D28]/40 shadow-[0_0_20px_5px_rgba(212,185,150,0.8)]"
              style={{ left: sparkLeft }}
            />
          )}
        </div>

        {/* 4 Steps Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-7 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = reducedMotion || progressValue >= step.threshold;

            return (
              <motion.div
                key={step.num}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: JUNXION_EASE,
                }}
                className={`relative rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 sm:p-6 ${
                  isActive
                    ? 'border-[#B54D28]/65 bg-white/[0.07] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]'
                    : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-bold transition-colors duration-300 ${
                        isActive
                          ? 'border-[#B54D28] bg-[#B54D28] text-white shadow-[0_0_22px_rgba(181,77,40,0.55)]'
                          : 'border-white/15 bg-white/5 text-[#A3ABA7]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4B996]">
                      {step.duration}
                    </span>
                  </div>
                  <Icon
                    className={`h-4 w-4 transition-colors duration-300 ${
                      isActive ? 'text-[#D4B996]' : 'text-[#A3ABA7]/60'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#FAF8F3]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#A3ABA7]">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
