import { MouseEvent, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, MessageSquare, ShieldCheck } from 'lucide-react';
import { useDesktopFinePointer } from './MotionPrimitives';

/**
 * Multi-device Hero showcase:
 * - Desktop (>= 768px): 3D-perspective SteelKhata AI sample dashboard + generic clean chat UI + glass HUD overlays
 * - Mobile (< 768px): Clean single device preview with zero clutter
 * - Pointer cursor tilt strictly active on fine-pointer desktops >= 1024px.
 */
export function HeroShowcase() {
  const desktopTilt = useDesktopFinePointer();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rawRotateX, { stiffness: 130, damping: 22 });
  const smoothRotateY = useSpring(rawRotateY, { stiffness: 130, damping: 22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!desktopTilt || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 4);
    rawRotateY.set(px * 5);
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
      className="relative max-w-6xl mx-auto mt-10 sm:mt-12"
      style={desktopTilt ? { perspective: 1300 } : undefined}
    >
      {/* DESKTOP / TABLET MULTI-DEVICE 3D COMPOSITION (>= md) */}
      <motion.div
        style={
          desktopTilt
            ? { rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="hidden md:block relative pt-4 pb-10 px-6 lg:px-10"
      >
        {/* Main Foreground Browser Frame: SteelKhata AI (Sample data) */}
        <div className="relative z-10 mx-auto max-w-[660px] rounded-2xl bg-white border border-[#E6E0D4] shadow-[0_32px_90px_-20px_rgba(22,21,19,0.16)] overflow-hidden">
          <div className="h-9 px-4 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C81E1E]" />
            </div>
            <span className="font-mono text-xs text-[#66615A]">steelkhata.sample // dashboard</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A]">
              Sample data
            </span>
          </div>

          <div className="grid grid-cols-12 bg-[#FAF8F3] min-h-[340px]">
            {/* Left Sidebar */}
            <div className="col-span-3 bg-white border-r border-[#E6E0D4] p-4 flex flex-col justify-between">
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
            <div className="col-span-9 p-5 space-y-4">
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
                <svg viewBox="0 0 460 104" className="w-full h-24" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#123C2D" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#123C2D" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="28" x2="460" y2="28" stroke="#E6E0D4" strokeDasharray="3 3" />
                  <line x1="0" y1="64" x2="460" y2="64" stroke="#E6E0D4" strokeDasharray="3 3" />
                  <path
                    d="M0,84 C55,66 95,74 148,50 C200,26 248,52 304,32 C355,14 405,28 460,16 L460,104 L0,104 Z"
                    fill="url(#heroCurveFill)"
                  />
                  <path
                    d="M0,84 C55,66 95,74 148,50 C200,26 248,52 304,32 C355,14 405,28 460,16"
                    fill="none"
                    stroke="#123C2D"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <circle cx="304" cy="32" r="4" fill="#B54D28" stroke="#FFFFFF" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="rounded-xl bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-xs">
                {[
                  { item: 'Sample SKU #104 · Steel Coil', status: 'Cash Entry' },
                  { item: 'Sample SKU #208 · Pipe Section', status: 'Credit Khata' },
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

        {/* Glass Zone 3 Overlay 1: Left Minimalist HUD Card (clear of browser sidebar) */}
        <div className="hidden lg:flex flex-col gap-2 absolute left-0 top-14 w-[205px] rounded-2xl bg-[#FAF8F3]/85 backdrop-blur-md border border-[#E6E0D4] p-4 shadow-[0_18px_40px_-12px_rgba(22,21,19,0.16)] z-20">
          <div className="flex items-center gap-2 text-[#161513]">
            <ShieldCheck className="w-4 h-4 text-[#B54D28]" strokeWidth={1.5} />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-medium">
              BUILT CLEANLY
            </span>
          </div>
          <p className="text-xs text-[#66615A] leading-relaxed">
            Bespoke React + TypeScript interface with zero template clutter.
          </p>
        </div>

        {/* Overlapping Generic Chat UI Phone Frame (Clean Generic Messages — NOT WhatsApp pixel clone) */}
        <div className="absolute right-4 lg:right-8 bottom-2 w-[230px] rounded-[26px] bg-[#0B0F0D] p-2.5 border border-white/15 shadow-[0_28px_60px_-15px_rgba(11,15,13,0.48)] z-20">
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

      {/* MOBILE CLEAN SINGLE DEVICE PREVIEW (< md) */}
      <div className="md:hidden">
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
            <div className="rounded-xl bg-white border border-[#E6E0D4] p-3">
              <svg viewBox="0 0 280 58" className="w-full h-12" aria-hidden="true">
                <path
                  d="M0,48 C45,38 75,44 122,26 C168,10 212,24 280,10"
                  fill="none"
                  stroke="#123C2D"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
