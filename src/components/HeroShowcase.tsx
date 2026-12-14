import { MouseEvent, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { useDesktopFinePointer } from './MotionPrimitives';

/**
 * Multi-device Hero showcase (~1100px max width):
 * - Desktop (>= 1024px): 3 clear depth layers (Back website concept via ConceptVisuals,
 *   Mid SteelKhata AI laptop frame labeled "SAMPLE DATA", Front generic chat interface),
 *   subtle emerald/terracotta glow, edge-tucked HUD pills (Glass Zone 3), max 4deg cursor tilt.
 * - Below 1024px (< lg): Single clean SteelKhata device preview, zero cursor tilt.
 */
export function HeroShowcase() {
  const desktopTilt = useDesktopFinePointer();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 130, damping: 24 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 130, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!desktopTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 3.5);
    rawRotateY.set(px * 4);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative max-w-[1100px] mx-auto mt-10 sm:mt-14"
      style={desktopTilt ? { perspective: 1400 } : undefined}
    >
      {/* DESKTOP LAYERED 3-TIER SHOWCASE (>= 1024px ONLY) */}
      <motion.div
        style={
          desktopTilt
            ? { rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="hidden lg:block relative pt-10 pb-16 px-10"
      >
        {/* Ambient Emerald + Terracotta Radial Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-16 top-10 bottom-6 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at 32% 45%, rgba(18, 60, 45, 0.34), transparent 55%), radial-gradient(ellipse at 72% 65%, rgba(181, 77, 40, 0.28), transparent 60%)',
          }}
        />

        {/* BACK LAYER: Text-free architectural preview shell (zero half-cut words) */}
        <div
          aria-hidden="true"
          className="absolute left-4 top-0 w-[390px] h-[225px] rounded-2xl bg-[#16130F] border border-[#D4B996]/35 overflow-hidden shadow-[0_24px_60px_-15px_rgba(11,15,13,0.35)] z-0 opacity-95 flex flex-col"
        >
          <div className="h-8 px-4 bg-[#0B0F0D] border-b border-white/10 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#D4B996]/60" />
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background:
                  'radial-gradient(circle at 28% 40%, rgba(212, 185, 150, 0.22), transparent 60%)',
              }}
            />
            <svg viewBox="0 0 390 190" aria-hidden="true" className="w-full h-full opacity-55">
              <path
                d="M28,190 L28,85 A42,42 0 0,1 112,85 L112,190 M138,190 L138,72 A46,46 0 0,1 230,72 L230,190 M256,190 L256,85 A42,42 0 0,1 340,85 L340,190"
                fill="none"
                stroke="#D4B996"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </div>

        {/* MID LAYER: SteelKhata AI Clean Laptop-Style Browser Frame */}
        <div className="relative z-10 mx-auto max-w-[660px] xl:max-w-[710px] mt-10 rounded-2xl bg-white border border-[#E6E0D4] shadow-[0_32px_90px_-18px_rgba(11,15,13,0.22)] overflow-hidden">
          <div className="h-9 px-4 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C81E1E]" />
            </div>
            <span className="font-mono text-xs text-[#66615A]">steelkhata.sample // dashboard</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A]">
              SAMPLE DATA
            </span>
          </div>

          <div className="grid grid-cols-12 bg-[#FAF8F3] min-h-[350px]">
            {/* Left Sidebar */}
            <div className="col-span-3 bg-white border-r border-[#E6E0D4] p-4 flex flex-col gap-3">
              <div className="space-y-2">
                <div className="font-sans text-xs font-bold text-[#161513] pb-2 border-b border-[#E6E0D4]">
                  SteelKhata AI
                </div>
                {['Ledger Overview', 'Branch Yards', 'Cash & Credit', 'SKU Lookup', 'Alerts'].map(
                  (item, idx) => (
                    <div
                      key={item}
                      className={`px-2.5 py-1.5 rounded-lg font-mono text-[10px] ${
                        idx === 0
                          ? 'bg-[#F2EDE2] text-[#161513] font-medium'
                          : 'text-[#66615A]'
                      }`}
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
              <div className="rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-2.5 font-mono text-[9px] text-[#66615A]">
                Studio Concept UI
              </div>
            </div>

            {/* Dashboard Body */}
            <div className="col-span-9 p-5 space-y-3.5">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'SAMPLE STOCK', val: '420 Units' },
                  { label: 'ACTIVE YARDS', val: 'Branch A / B' },
                  { label: 'RECONCILIATION', val: 'Daily Sync' },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl bg-white border border-[#E6E0D4] p-3"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#66615A] block">
                      {metric.label}
                    </span>
                    <span className="font-sans text-sm font-bold text-[#161513] mt-0.5 block">
                      {metric.val}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-white border border-[#E6E0D4] p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#66615A]">
                    BRANCH LEDGER FLOW (SAMPLE DATA)
                  </span>
                  <span className="font-mono text-[10px] text-[#B54D28] font-medium">
                    Illustrative curve
                  </span>
                </div>
                <svg viewBox="0 0 460 98" className="w-full h-22" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#123C2D" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#123C2D" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="26" x2="460" y2="26" stroke="#E6E0D4" strokeDasharray="3 3" />
                  <line x1="0" y1="60" x2="460" y2="60" stroke="#E6E0D4" strokeDasharray="3 3" />
                  <path
                    d="M0,80 C55,62 95,70 148,46 C200,24 248,50 304,30 C355,14 405,26 460,14 L460,98 L0,98 Z"
                    fill="url(#heroCurveFill)"
                  />
                  <path
                    d="M0,80 C55,62 95,70 148,46 C200,24 248,50 304,30 C355,14 405,26 460,14"
                    fill="none"
                    stroke="#123C2D"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="304" cy="30" r="4" fill="#B54D28" stroke="#FFFFFF" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="rounded-xl bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-xs lg:mr-24 xl:mr-16">
                {[
                  { item: 'Sample SKU #104 · Coil Stock', status: 'Cash Entry' },
                  { item: 'Sample SKU #208 · Pipe Section', status: 'Credit Ledger' },
                ].map((row) => (
                  <div key={row.item} className="px-3.5 py-2 flex items-center justify-between">
                    <span className="font-medium text-[#161513]">{row.item}</span>
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] text-[#161513]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Glass Zone 3 Edge HUD 1: Tucked cleanly along bottom-left outside mid frame */}
        <div className="flex flex-col gap-1.5 absolute left-0 -bottom-1 w-[184px] xl:w-[195px] rounded-2xl bg-[#FAF8F3]/85 backdrop-blur-md border border-[#E6E0D4] p-4 shadow-[0_20px_48px_-12px_rgba(22,21,19,0.16)] z-20">
          <div className="flex items-center gap-2 text-[#161513]">
            <ShieldCheck className="w-4 h-4 text-[#B54D28]" strokeWidth={1.5} />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-medium">
              BUILT CLEANLY
            </span>
          </div>
          <p className="text-xs text-[#66615A] leading-relaxed">
            Custom React + TypeScript interface with zero template clutter.
          </p>
        </div>

        {/* Glass Zone 3 Edge HUD 2: Top-right floating pill beside chat frame */}
        <div className="inline-flex items-center gap-2 absolute right-6 top-6 px-3.5 py-2 rounded-full bg-[#FAF8F3]/85 backdrop-blur-md border border-[#E6E0D4] shadow-[0_12px_30px_-10px_rgba(22,21,19,0.14)] z-20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C81E1E]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#161513] font-medium">
            DIRECT BRIEF FLOW
          </span>
        </div>

        {/* FRONT LAYER: Generic Clean Chat Mobile Frame overlapping bottom-right */}
        <div className="absolute right-0 bottom-1 w-[232px] rounded-[26px] bg-[#0B0F0D] p-2.5 border border-white/15 shadow-[0_32px_70px_-15px_rgba(11,15,13,0.52)] z-30">
          <div className="rounded-[18px] bg-[#FAF8F3] overflow-hidden border border-white/10">
            <div className="px-3.5 py-2.5 bg-[#0B0F0D] text-[#FAF8F3] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-[#D4B996]" strokeWidth={1.5} />
                <span className="font-sans text-xs font-semibold">Client Inquiry</span>
              </div>
              <span className="font-mono text-[9px] uppercase text-[#D4B996]">Chat UI</span>
            </div>

            <div className="p-3 space-y-2 text-[11px] leading-snug">
              <div className="rounded-xl rounded-tl-sm bg-white border border-[#E6E0D4] p-2.5 text-[#161513]">
                We need a website + booking system for our business.
              </div>
              <div className="rounded-xl rounded-tr-sm bg-[#123C2D] p-2.5 text-[#FAF8F3] ml-3">
                Custom scope ready. Booking &amp; inquiry flow mapped out.
              </div>
              <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-[#66615A]">
                <span>Auto-structured brief</span>
                <ArrowUpRight className="w-3 h-3 text-[#B54D28]" strokeWidth={1.75} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* BELOW 1024px (< lg): ONE CLEAN DEVICE PREVIEW ONLY, NO CURSOR TILT */}
      <div className="lg:hidden max-w-xl mx-auto">
        <div className="rounded-2xl bg-white border border-[#E6E0D4] shadow-[0_20px_50px_-15px_rgba(22,21,19,0.14)] overflow-hidden">
          <div className="px-4 py-3 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2">
            <span className="font-sans text-xs font-bold text-[#161513]">SteelKhata AI</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A]">
              Sample data
            </span>
          </div>
          <div className="p-4 space-y-3 bg-[#FAF8F3]">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white border border-[#E6E0D4] p-3">
                <span className="font-mono text-[9px] uppercase text-[#66615A] block">
                  CONCEPT VIEW
                </span>
                <span className="font-sans text-xs font-bold text-[#161513]">Branch Ledger</span>
              </div>
              <div className="rounded-xl bg-[#123C2D] p-3 text-[#FAF8F3]">
                <span className="font-mono text-[9px] uppercase text-[#D4B996] block">
                  BOOKING FLOW
                </span>
                <span className="font-sans text-xs font-bold">Direct Dispatch</span>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-[11px]">
              {[
                { label: 'Branch A', val: '120 units' },
                { label: 'Branch B', val: '85 units' },
                { label: 'Branch C', val: '64 units' },
              ].map((row) => (
                <div key={row.label} className="px-3 py-1.5 flex items-center justify-between">
                  <span className="font-medium text-[#161513]">{row.label}</span>
                  <span className="font-mono text-[10px] text-[#66615A]">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
