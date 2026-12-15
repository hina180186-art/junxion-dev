import { MouseEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  Calendar,
  Check,
  Globe,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { JUNXION_EASE, useDesktopFinePointer, useReducedMotion } from '../MotionPrimitives';

type HeroMode = 'websites' | 'apps' | 'ai-ads' | 'whatsapp';

const HERO_MODES: Array<{ id: HeroMode; label: string }> = [
  { id: 'websites', label: 'Websites' },
  { id: 'apps', label: 'Apps' },
  { id: 'ai-ads', label: 'AI Ads' },
  { id: 'whatsapp', label: 'WhatsApp Bot' },
];

const FLOATING_CHIPS = [
  { label: 'Websites', icon: Globe, pos: '-left-4 top-16', delay: 0 },
  { label: 'Apps', icon: Layers, pos: '-right-4 top-20', delay: 0.6 },
  { label: 'SEO', icon: Search, pos: '-left-6 bottom-28', delay: 1.1 },
  { label: 'AI Ads', icon: Sparkles, pos: 'right-4 -bottom-4', delay: 1.6 },
  { label: 'WhatsApp Automation', icon: MessageCircle, pos: 'left-10 -bottom-5', delay: 2.1 },
];

export function HeroInteractiveStage() {
  const [activeMode, setActiveMode] = useState<HeroMode>('websites');
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopTilt = useDesktopFinePointer();
  const reducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!desktopTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 5.5);
    rawRotateY.set(px * 6);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full"
      style={desktopTilt ? { perspective: 1200 } : undefined}
    >
      {/* Interactive Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Hero showcase modes"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/75 backdrop-blur-xl border border-[#E6E0D4] shadow-[0_12px_32px_-12px_rgba(11,15,13,0.08)] mb-5 w-full sm:w-fit"
      >
        {HERO_MODES.map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveMode(mode.id)}
              className={`relative px-3.5 py-2 min-h-[40px] sm:min-h-[38px] rounded-full font-mono text-xs uppercase tracking-[0.1em] transition-colors flex-1 sm:flex-none text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B54D28] ${
                isActive ? 'text-[#FAF8F3] font-medium' : 'text-[#66615A] hover:text-[#161513]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-stage-tab-bg"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 360, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[#B54D28] -z-10"
                />
              )}
              {mode.label}
            </button>
          );
        })}
      </div>

      {/* Interactive 3D Layered Glass Stage */}
      <motion.div
        style={
          desktopTilt
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="relative pt-3 pb-8 sm:px-4"
      >
        {/* Ambient Emerald + Terracotta Glow behind the stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-60"
          style={{
            background:
              'radial-gradient(circle at 28% 35%, rgba(18, 60, 45, 0.2), transparent 56%), radial-gradient(circle at 75% 70%, rgba(181, 77, 40, 0.18), transparent 60%)',
          }}
        />

        {/* Back Glass Wireframe Card */}
        <div
          aria-hidden="true"
          className="hidden sm:flex flex-col justify-between absolute right-1 top-0 w-[68%] h-[230px] rounded-[20px] bg-white/50 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(11,15,13,0.06)] p-4 z-0"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E6E0D4]" />
              <span className="w-2 h-2 rounded-full bg-[#E6E0D4]" />
            </div>
            <span className="font-mono text-xs text-[#66615A] uppercase tracking-[0.12em]">
              Wireframe Layer
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 opacity-65">
            <div className="h-24 rounded-xl bg-[#F2EDE2]/80 border border-[#E6E0D4]" />
            <div className="h-24 rounded-xl bg-[#F2EDE2]/80 border border-[#E6E0D4]" />
            <div className="h-24 rounded-xl bg-[#F2EDE2]/80 border border-[#E6E0D4]" />
          </div>
        </div>

        {/* Center Main Primary Frosted-Glass Browser / Dashboard Frame */}
        <div className="relative z-10 mt-5 sm:mr-8 rounded-[22px] bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_24px_60px_rgba(11,15,13,0.09)] overflow-hidden">
          <div className="h-10 px-4 bg-[#FAF8F3]/90 border-b border-[#E6E0D4] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#123C2D]" />
            </div>
            <span className="font-mono text-xs text-[#66615A] truncate">
              junxion.preview // {activeMode}
            </span>
            <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A] shrink-0">
              Interactive
            </span>
          </div>

          <div className="p-5 sm:p-6 min-h-[295px] flex flex-col justify-between bg-gradient-to-br from-white/90 to-[#FAF8F3]/80">
            <AnimatePresence mode="wait">
              {activeMode === 'websites' && (
                <motion.div
                  key="websites"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                        EDITORIAL CONVERSION SITE
                      </span>
                      <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                        Clear headline, focal call to action &amp; mobile speed.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6F0EC] text-[#123C2D] font-mono text-xs shrink-0">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Edge Fast</span>
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-4 grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-7 space-y-2">
                      <div className="h-3 w-3/4 rounded bg-[#161513]/85" />
                      <div className="h-2.5 w-full rounded bg-[#66615A]/30" />
                      <div className="h-2.5 w-5/6 rounded bg-[#66615A]/25" />
                      <div className="pt-1 flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#B54D28] text-[#FAF8F3] font-mono text-xs">
                          Book Call
                        </span>
                        <span className="px-3 py-1 rounded-full bg-white border border-[#E6E0D4] text-[#161513] font-mono text-xs">
                          Explore
                        </span>
                      </div>
                    </div>
                    <div className="col-span-5 h-24 rounded-xl bg-gradient-to-br from-[#123C2D] to-[#0B0F0D] p-3 flex flex-col justify-between text-[#FAF8F3]">
                      <span className="font-mono text-xs text-[#D4B996]">SPEED CHECK</span>
                      <span className="font-sans text-sm font-bold">Clean DOM · Minimal JS</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeMode === 'apps' && (
                <motion.div
                  key="apps"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                        OPERATIONS &amp; BOOKING PORTAL
                      </span>
                      <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                        Interactive scheduling, client records &amp; team dashboards.
                      </p>
                    </div>
                    <Calendar className="w-5 h-5 text-[#123C2D] shrink-0" />
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { k: 'PORTAL VIEW', v: 'Role Login' },
                      { k: 'BOOKINGS', v: 'Live Queue' },
                      { k: 'DATABASE', v: 'Synced API' },
                    ].map((tile) => (
                      <div
                        key={tile.k}
                        className="rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-3"
                      >
                        <span className="font-mono text-xs text-[#66615A] block">{tile.k}</span>
                        <span className="font-sans text-sm font-bold text-[#161513] mt-0.5 block">
                          {tile.v}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-xs">
                    {[
                      { row: 'Consultation Slot · Morning', tag: 'Confirmed' },
                      { row: 'Order Dispatch Queue #04', tag: 'In Progress' },
                    ].map((r) => (
                      <div key={r.row} className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="font-medium text-[#161513]">{r.row}</span>
                        <span className="font-mono px-2.5 py-0.5 rounded-full bg-[#E6F0EC] text-[#123C2D]">
                          {r.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeMode === 'ai-ads' && (
                <motion.div
                  key="ai-ads"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                      AI PRODUCT VISUALS &amp; UGC ADS
                    </span>
                    <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                      Hook-driven creative variations ready to test across Meta &amp; Google.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#0B0F0D] text-[#FAF8F3] p-4 flex flex-col justify-between min-h-[145px] border border-white/10">
                      <span className="font-mono text-xs text-[#D4B996]">HOOK VARIANT A</span>
                      <p className="font-sans text-sm font-bold">
                        Studio product backdrop without an expensive shoot.
                      </p>
                      <span className="font-mono text-xs text-[#A3ABA7]">4:5 &amp; 9:16 Exports</span>
                    </div>
                    <div className="rounded-xl bg-[#F2EDE2] border border-[#E6E0D4] p-4 flex flex-col justify-between min-h-[145px]">
                      <span className="font-mono text-xs text-[#9A3F1F]">COPY + ANGLE B</span>
                      <p className="font-sans text-sm font-bold text-[#161513]">
                        Headline, offer badge &amp; conversion callout tested side by side.
                      </p>
                      <span className="font-mono text-xs text-[#66615A]">Static + Motion Pack</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeMode === 'whatsapp' && (
                <motion.div
                  key="whatsapp"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: JUNXION_EASE }}
                  className="space-y-3"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                      24/7 AUTOMATED LEAD FLOW
                    </span>
                    <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                      Instant reply, scope questions &amp; calendar/CRM sync.
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-3.5 text-xs">
                    <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white border border-[#E6E0D4] p-2.5 text-[#161513]">
                      &ldquo;Hi, I want to book a consultation and see service options.&rdquo;
                    </div>
                    <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#123C2D] text-[#FAF8F3] p-2.5">
                      Automated reply sent in seconds: options shared &amp; brief logged to CRM.
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-4 mt-4 border-t border-[#E6E0D4] flex items-center justify-between text-xs font-mono text-[#66615A]">
              <span>Generic UI preview</span>
              <span className="inline-flex items-center gap-1.5 text-[#123C2D]">
                <Check className="w-3.5 h-3.5" />
                <span>Custom coded</span>
              </span>
            </div>
          </div>
        </div>

        {/* Overlapping Front Glass Notification Card */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-0 bottom-2 z-20 w-[235px] rounded-[20px] bg-[#0B0F0D]/90 backdrop-blur-xl border border-white/15 text-[#FAF8F3] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D4B996]">
              SYSTEM SYNC
            </span>
            <span className="w-2 h-2 rounded-full bg-[#123C2D] ring-2 ring-[#D4B996]/50" />
          </div>
          <p className="text-xs text-[#FAF8F3] font-medium leading-relaxed">
            New brief captured → WhatsApp notification sent → Follow-up ready.
          </p>
        </div>

        {/* 5 Floating Frosted-Glass Chips on Desktop */}
        {FLOATING_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <motion.div
              key={chip.label}
              animate={reducedMotion ? undefined : { y: [-4, 4, -4] }}
              transition={{
                duration: 4.6,
                delay: chip.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`hidden xl:inline-flex items-center gap-2 absolute ${chip.pos} z-30 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_14px_34px_rgba(11,15,13,0.08)] font-mono text-xs text-[#161513] pointer-events-none`}
            >
              <Icon className="w-3.5 h-3.5 text-[#B54D28]" strokeWidth={1.75} />
              <span>{chip.label}</span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Compact Chips on Tablet / Mobile (< xl) without horizontal overflow */}
      <div className="flex xl:hidden flex-wrap items-center gap-2 mt-2">
        {FLOATING_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[#E6E0D4] font-mono text-xs text-[#161513]"
            >
              <Icon className="w-3.5 h-3.5 text-[#B54D28]" strokeWidth={1.75} />
              <span>{chip.label}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
