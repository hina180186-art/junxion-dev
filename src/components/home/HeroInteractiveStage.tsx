import { MouseEvent, useEffect, useRef, useState } from 'react';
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
  { label: 'Apps', icon: Layers, pos: '-right-4 top-16', delay: 0.5 },
  { label: 'SEO', icon: Search, pos: '-left-5 bottom-24', delay: 1.0 },
  { label: 'AI Ads', icon: Sparkles, pos: 'right-4 -bottom-4', delay: 1.5 },
  { label: 'WhatsApp Automation', icon: MessageCircle, pos: 'left-8 -bottom-5', delay: 2.0 },
];

export function HeroInteractiveStage() {
  const [activeMode, setActiveMode] = useState<HeroMode>('websites');
  const [pausedAutoCycle, setPausedAutoCycle] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopTilt = useDesktopFinePointer();
  const reducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 150, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 150, damping: 24 });

  useEffect(() => {
    if (pausedAutoCycle || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveMode((prev) => {
        const idx = HERO_MODES.findIndex((m) => m.id === prev);
        return HERO_MODES[(idx + 1) % HERO_MODES.length].id;
      });
    }, 4800);
    return () => window.clearInterval(id);
  }, [pausedAutoCycle, reducedMotion]);

  const handleSelectMode = (mode: HeroMode) => {
    setPausedAutoCycle(true);
    setActiveMode(mode);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!desktopTilt || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 6);
    rawRotateY.set(px * 6.5);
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
      style={desktopTilt ? { perspective: 1400 } : undefined}
    >
      {/* Interactive Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Hero showcase modes"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/80 backdrop-blur-xl border border-[#E6E0D4] shadow-[0_12px_32px_-12px_rgba(11,15,13,0.08)] mb-5 w-full sm:w-fit"
      >
        {HERO_MODES.map((mode) => {
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectMode(mode.id)}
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

      {/* True 3D Multi-Plane Interactive Stage */}
      <motion.div
        animate={desktopTilt && !reducedMotion ? { y: [-6, 6, -6] } : undefined}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={
          desktopTilt
            ? { rotateX, rotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="relative pt-3 pb-10 sm:px-4"
      >
        {/* Ambient Emerald + Terracotta Glow behind stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full blur-3xl opacity-65"
          style={{
            background:
              'radial-gradient(circle at 28% 35%, rgba(18, 60, 45, 0.22), transparent 56%), radial-gradient(circle at 75% 70%, rgba(181, 77, 40, 0.2), transparent 60%)',
          }}
        />

        {/* LAYER 1: Back Architectural Wireframe Plane (translateZ -30px) */}
        <div
          aria-hidden="true"
          style={desktopTilt ? { transform: 'translateZ(-30px)' } : undefined}
          className="hidden sm:flex flex-col justify-between absolute right-0 top-0 w-[72%] h-[238px] rounded-[22px] bg-white/55 backdrop-blur-xl border border-white/85 shadow-[0_20px_50px_rgba(11,15,13,0.06)] p-4 z-0 overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded bg-[#F2EDE2] border border-[#E6E0D4] font-mono text-[10px] text-[#161513]">
                tsx
              </span>
              <span className="px-2 py-0.5 rounded bg-[#E6F0EC] border border-[#123C2D]/15 font-mono text-[10px] text-[#123C2D]">
                schema
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#66615A] uppercase tracking-[0.12em]">
              Grid Schematic
            </span>
          </div>

          <svg
            viewBox="0 0 280 96"
            className="w-full h-24 opacity-60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 74 C 65 74, 80 30, 138 38 C 190 45, 210 18, 270 16"
              stroke="#B54D28"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <path
              d="M10 86 L 270 86 M 95 10 L 95 86 M 185 10 L 185 86"
              stroke="#161513"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <circle cx="138" cy="38" r="3.5" fill="#123C2D" />
            <circle cx="270" cy="16" r="3.5" fill="#B54D28" />
          </svg>
        </div>

        {/* LAYER 2: Center Primary Glassmorphic Window (translateZ 20px) */}
        <div
          style={desktopTilt ? { transform: 'translateZ(20px)' } : undefined}
          className="relative z-10 mt-6 sm:mr-8 rounded-[22px] bg-white/85 backdrop-blur-xl border border-white shadow-[0_24px_60px_rgba(11,15,13,0.1)] overflow-hidden"
        >
          {/* Specular diagonal sheen */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 6.2, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent -skew-x-12 z-20"
            />
          )}

          <div className="h-10 px-4 bg-[#FAF8F3]/95 border-b border-[#E6E0D4] flex items-center justify-between gap-2">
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

          <div className="p-5 sm:p-6 min-h-[305px] flex flex-col justify-between bg-gradient-to-br from-white/95 to-[#FAF8F3]/85">
            <AnimatePresence mode="wait">
              {activeMode === 'websites' && (
                <motion.div
                  key="websites"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.14, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                        CONVERSION FUNNEL ARCHITECTURE
                      </span>
                      <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                        Clear headline, focal action &amp; mobile speed.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6F0EC] text-[#123C2D] font-mono text-xs shrink-0">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Edge Fast</span>
                    </span>
                  </div>

                  {/* Interactive Funnel Stage Row */}
                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                    {['01 Landing', '02 Trust Proof', '03 Book Call'].map((step, i) => (
                      <div
                        key={step}
                        className={`rounded-lg border px-2.5 py-2 ${
                          i === 2
                            ? 'border-[#B54D28]/40 bg-[#B54D28]/10 text-[#9A3F1F] font-semibold'
                            : 'border-[#E6E0D4] bg-[#FAF8F3] text-[#66615A]'
                        }`}
                      >
                        {step}
                      </div>
                    ))}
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
                      <span className="font-mono text-[10px] text-[#D4B996]">SPEED CHECK</span>
                      <span className="font-sans text-xs font-bold leading-snug">
                        Clean DOM · Semantic HTML
                      </span>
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
                  transition={{ duration: 0.14, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                        OPERATIONS &amp; BOOKING PORTAL
                      </span>
                      <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                        Live calendar slots, client records &amp; team dashboards.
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
                        <span className="font-mono text-[10px] text-[#66615A] block">{tile.k}</span>
                        <span className="font-sans text-sm font-bold text-[#161513] mt-0.5 block">
                          {tile.v}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-xs">
                    {[
                      { row: 'Consultation · 10:30 Slot', tag: 'Confirmed' },
                      { row: 'Patient Intake Record #204', tag: 'Synced' },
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
                  transition={{ duration: 0.14, ease: JUNXION_EASE }}
                  className="space-y-4"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                      AI PRODUCT VISUALS &amp; UGC ADS
                    </span>
                    <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                      Hook-driven creative packs formatted in 9:16 &amp; 1:1.
                    </p>
                  </div>

                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-5 rounded-xl bg-[#0B0F0D] text-[#FAF8F3] p-3.5 flex flex-col justify-between min-h-[150px] border border-white/10">
                      <span className="font-mono text-[10px] text-[#D4B996]">9:16 REEL HOOK</span>
                      <p className="font-sans text-xs font-bold leading-snug">
                        Studio product lighting generated for mobile feeds.
                      </p>
                      <span className="font-mono text-[10px] text-[#A3ABA7]">Variant A</span>
                    </div>
                    <div className="col-span-7 rounded-xl bg-[#F2EDE2] border border-[#E6E0D4] p-3.5 flex flex-col justify-between min-h-[150px]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-[#9A3F1F]">1:1 FEED CARD</span>
                        <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-[#161513]">
                          Angle B
                        </span>
                      </div>
                      <p className="font-sans text-xs font-bold text-[#161513] leading-snug">
                        Headline + offer badge + product angle built to convert cold traffic.
                      </p>
                      <span className="font-mono text-[10px] text-[#66615A]">Ready to Launch</span>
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
                  transition={{ duration: 0.14, ease: JUNXION_EASE }}
                  className="space-y-3"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#9A3F1F] block mb-1">
                      24/7 AUTOMATED LEAD QUALIFICATION
                    </span>
                    <p className="font-sans text-lg font-bold text-[#161513] leading-snug">
                      Multi-step replies, budget filtering &amp; instant call routing.
                    </p>
                  </div>

                  <div className="space-y-2 rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-3.5 text-xs">
                    <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-white border border-[#E6E0D4] p-2.5 text-[#161513]">
                      &ldquo;Hi, I need a booking website and automated WhatsApp inquiries.&rdquo;
                    </div>
                    <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm bg-[#123C2D] text-[#FAF8F3] p-2.5">
                      Got it! Which timeline works best, and should I reserve tomorrow&apos;s call slot?
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#E6F0EC] px-2.5 py-1.5 font-mono text-[10px] text-[#123C2D]">
                      <span>Lead qualified &amp; logged</span>
                      <span>Step 2/3 Complete</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-4 mt-4 border-t border-[#E6E0D4] flex items-center justify-between text-xs font-mono text-[#66615A]">
              <span>Generic interface preview</span>
              <span className="inline-flex items-center gap-1.5 text-[#123C2D]">
                <Check className="w-3.5 h-3.5" />
                <span>Custom coded</span>
              </span>
            </div>
          </div>
        </div>

        {/* LAYER 3A: Front Floating HUD Card — Radial Check Ring (translateZ 55px) */}
        <div
          aria-hidden="true"
          style={desktopTilt ? { transform: 'translateZ(55px)' } : undefined}
          className="hidden sm:flex items-center gap-3 absolute left-0 bottom-0 z-20 rounded-2xl bg-white/90 backdrop-blur-xl border border-white shadow-[0_20px_50px_rgba(11,15,13,0.14)] px-3.5 py-3"
        >
          <svg viewBox="0 0 36 36" className="w-9 h-9 -rotate-90 shrink-0">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#E6E0D4" strokeWidth="3.2" />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="#123C2D"
              strokeWidth="3.2"
              strokeDasharray="88"
              strokeDashoffset="6"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#66615A]">
              SPEED &amp; SEO
            </div>
            <div className="text-xs font-bold text-[#161513]">Architecture Ready</div>
          </div>
        </div>

        {/* LAYER 3B: Front Floating Obsidian HUD Card — Lead Routing (translateZ 55px) */}
        <div
          aria-hidden="true"
          style={desktopTilt ? { transform: 'translateZ(55px)' } : undefined}
          className="hidden sm:block absolute right-0 bottom-1 z-20 w-[228px] rounded-[20px] bg-[#0B0F0D]/95 backdrop-blur-xl border border-white/15 text-[#FAF8F3] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4B996]">
              LIVE LEAD ROUTING
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-[#E6F0EC]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              ACTIVE
            </span>
          </div>
          <p className="text-xs text-[#FAF8F3]/90 font-medium leading-relaxed">
            New brief captured → WhatsApp notification sent → Follow-up ready.
          </p>
        </div>

        {/* 5 Orbiting Frosted-Glass Chips on Desktop */}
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
              style={desktopTilt ? { transform: 'translateZ(42px)' } : undefined}
              className={`hidden xl:inline-flex items-center gap-2 absolute ${chip.pos} z-30 px-3.5 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-white shadow-[0_14px_34px_rgba(11,15,13,0.09)] font-mono text-xs text-[#161513] pointer-events-none`}
            >
              <Icon className="w-3.5 h-3.5 text-[#B54D28]" strokeWidth={1.75} />
              <span>{chip.label}</span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Compact Chips on Tablet / Mobile (< xl) */}
      <div className="flex xl:hidden flex-wrap items-center gap-2 mt-2">
        {FLOATING_CHIPS.map((chip) => {
          const Icon = chip.icon;
          return (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#E6E0D4] font-mono text-xs text-[#161513]"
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
