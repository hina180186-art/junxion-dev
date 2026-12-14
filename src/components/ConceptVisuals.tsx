import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Check } from 'lucide-react';

export function ConceptMockup({
  id,
  showSampleTag = true,
}: {
  id: string;
  showSampleTag?: boolean;
}) {
  if (id === 'steelkhata-ai') {
    return (
      <div className="w-full h-full bg-[#ECEAE3] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full rounded-xl bg-white border border-[#E6E0D4] shadow-lg flex flex-col overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="h-8 px-3.5 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] text-[#66615A]">steelkhata.sample</span>
            {showSampleTag && (
              <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded bg-[#F2EDE2] text-[#66615A]">
                Sample data
              </span>
            )}
          </div>
          <div className="flex-1 p-3.5 bg-[#FAF8F3] grid grid-cols-12 gap-3 min-h-0">
            <div className="hidden sm:flex col-span-3 flex-col gap-1.5 bg-white rounded-lg border border-[#E6E0D4] p-2">
              <div className="px-2 py-1 rounded bg-[#123C2D] text-[#FAF8F3] font-mono text-[8px]">
                Stock Ledger
              </div>
              <div className="px-2 py-1 font-mono text-[8px] text-[#66615A]">Cash / Credit</div>
              <div className="px-2 py-1 font-mono text-[8px] text-[#66615A]">Branch Reports</div>
            </div>
            <div className="col-span-12 sm:col-span-9 flex flex-col gap-2.5 min-h-0">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-white border border-[#E6E0D4] p-2">
                  <span className="font-mono text-[7px] text-[#66615A] block">YARDS</span>
                  <span className="font-sans text-[11px] font-bold text-[#161513]">03 Active</span>
                </div>
                <div className="rounded-lg bg-white border border-[#E6E0D4] p-2">
                  <span className="font-mono text-[7px] text-[#66615A] block">SAMPLE SKUS</span>
                  <span className="font-sans text-[11px] font-bold text-[#B54D28]">Indexed</span>
                </div>
                <div className="rounded-lg bg-[#123C2D] p-2 text-[#FAF8F3]">
                  <span className="font-mono text-[7px] text-[#D4B996] block">RECONCILE</span>
                  <span className="font-sans text-[11px] font-bold">Auto Sync</span>
                </div>
              </div>

              {/* 3 Compact Sample Ledger Rows ("Branch A/B/C" + small round numbers) */}
              <div className="rounded-lg bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-[9.5px]">
                {[
                  { branch: 'Branch A', units: '120 units' },
                  { branch: 'Branch B', units: '85 units' },
                  { branch: 'Branch C', units: '64 units' },
                ].map((row) => (
                  <div key={row.branch} className="px-2.5 py-1.5 flex items-center justify-between">
                    <span className="font-medium text-[#161513]">{row.branch}</span>
                    <span className="font-mono text-[9px] text-[#66615A]">{row.units}</span>
                  </div>
                ))}
              </div>

              <div className="flex-1 rounded-lg bg-white border border-[#E6E0D4] p-3 flex items-end">
                <svg viewBox="0 0 320 72" className="w-full h-16" aria-hidden="true">
                  <path
                    d="M0,62 C44,46 82,52 128,32 C175,14 218,36 266,20 C290,12 308,16 320,10"
                    fill="none"
                    stroke="#123C2D"
                    strokeWidth="2.3"
                  />
                  <path
                    d="M0,62 C44,46 82,52 128,32 C175,14 218,36 266,20 C290,12 308,16 320,10 L320,72 L0,72 Z"
                    fill="#123C2D"
                    fillOpacity="0.1"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'insta-skin-clinic') {
    return (
      <div className="w-full h-full bg-[#EFE8DA] p-4 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full rounded-xl bg-[#FAF8F3] border border-[#E6E0D4] p-3.5 grid grid-cols-12 gap-3 transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="col-span-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#B54D28]">
                SAMPLE TREATMENT VIEW
              </span>
              <p className="font-sans text-sm font-bold text-[#161513] mt-1 leading-tight">
                Clarity on Care,{' '}
                <span className="font-serif italic font-normal text-[#123C2D]">Fees</span> &amp; Booking
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="px-2.5 py-1 rounded bg-white border border-[#E6E0D4] font-mono text-[8px] text-[#66615A] flex justify-between">
                <span>Consultation</span>
                {showSampleTag && <span>Sample data</span>}
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B54D28] text-[#FAF8F3] font-mono text-[8px] font-medium">
                <Calendar className="w-2.5 h-2.5" /> Book Visit
              </span>
            </div>
          </div>
          <div className="col-span-5 rounded-xl bg-gradient-to-b from-[#E5D7C3] to-[#D4C2AA] flex items-end justify-center p-2">
            <svg viewBox="0 0 60 72" className="w-11 h-14" aria-hidden="true">
              <rect x="18" y="20" width="24" height="44" rx="5" fill="#FAF8F3" />
              <rect x="24" y="11" width="12" height="9" rx="2" fill="#B54D28" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'apex-arena-gym') {
    return (
      <div className="w-full h-full bg-[#0B0F0D] p-4 sm:p-5 flex flex-col justify-between text-[#FAF8F3] overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-[#A3ABA7]">
          <span>MEMBERSHIP PORTAL</span>
          {showSampleTag && <span className="text-[#D4B996]">Sample data</span>}
        </div>
        <p className="font-sans text-lg sm:text-xl font-extrabold tracking-tight leading-none my-auto py-2">
          TRAIN WITH A CLEAR{' '}
          <span className="text-[#D4B996]">PLAN.</span>
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2 text-[9px]">
            <span className="font-mono text-[7.5px] text-[#D4B996] block">MONTHLY PASS</span>
            <span className="flex items-center gap-1 mt-0.5">
              <Check className="w-2.5 h-2.5 text-[#D4B996]" /> Full Access
            </span>
          </div>
          <div className="rounded-lg bg-[#B54D28] p-2 text-[9px]">
            <span className="font-mono text-[7.5px] text-[#FAF8F3]/85 block">COACHED TIER</span>
            <span className="font-semibold block mt-0.5">Join Trial →</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#211C16] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-4xl h-full rounded-xl bg-[#16130F] border border-[#D4B996]/25 flex flex-col overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="h-8 px-4 bg-[#0B0F0D] border-b border-white/10 flex items-center justify-between font-mono text-[9px] text-[#A3ABA7]">
          <span>royalmeridian.sample</span>
          <div className="flex items-center gap-2">
            <span className="text-[#D4B996] uppercase hidden sm:inline">
              Venue Spaces &amp; Inquiry
            </span>
            {showSampleTag && (
              <span className="px-2 py-0.5 rounded bg-white/10 text-[#FAF8F3] uppercase text-[8px]">
                Sample data
              </span>
            )}
          </div>
        </div>
        <div className="relative flex-1 p-5 flex items-center justify-between gap-4 overflow-hidden">
          <svg
            viewBox="0 0 600 180"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          >
            <path
              d="M40,180 L40,75 A50,50 0 0,1 140,75 L140,180 M180,180 L180,65 A55,55 0 0,1 290,65 L290,180 M330,180 L330,65 A55,55 0 0,1 440,65 L440,180 M480,180 L480,75 A50,50 0 0,1 580,75 L580,180"
              fill="none"
              stroke="#D4B996"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
          </svg>
          <div className="relative z-10 space-y-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D4B996] block">
              GRAND CELEBRATIONS &amp; EVENTS
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-[#FAF8F3] tracking-[0.04em]">
              THE ROYAL MERIDIAN
            </p>
          </div>
          <div className="hidden sm:block relative z-10 rounded-xl bg-[#FAF8F3] text-[#161513] p-3 w-48 shadow-lg">
            <span className="font-mono text-[8px] uppercase text-[#B54D28] font-semibold block">
              DIRECT VENUE BRIEF
            </span>
            <p className="text-[10px] font-semibold mt-0.5">Capacity &amp; Date Check</p>
            <span className="inline-block mt-2 px-2.5 py-1 rounded bg-[#B54D28] text-[#FAF8F3] font-mono text-[8px]">
              Send Inquiry →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CSS + SVG only Frosted Glass Architectural Slabs (zero Three.js):
 * - 3 larger layered frosted slabs bleeding off right edge without overlapping copy
 * - Desktop (>= 1024px) only with slow optional 8px / 10s float respecting prefers-reduced-motion.
 */
export function PhilosophyGlassSculpture() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="hidden lg:flex relative h-72 items-center justify-end overflow-visible -mr-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 w-[440px] h-[300px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(18, 60, 45, 0.78), rgba(181, 77, 40, 0.36) 55%, transparent 78%)',
        }}
      />

      <motion.div
        animate={prefersReduced ? undefined : { y: [-6, 6, -6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[380px] h-64 flex items-center justify-center"
      >
        <svg viewBox="0 0 380 260" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path
            d="M36,214 Q190,18 352,118"
            fill="none"
            stroke="#D4B996"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </svg>

        {/* Slab 1 (Back Left) */}
        <div
          className="absolute left-6 top-6 w-40 h-52 rounded-3xl border border-[#D4B996]/40 bg-gradient-to-br from-[#123C2D]/60 via-white/[0.06] to-transparent backdrop-blur-md shadow-2xl overflow-hidden"
          style={{ transform: 'rotate(-14deg) skewY(-6deg)' }}
        >
          <div className="h-px w-full bg-gradient-to-r from-[#D4B996]/80 via-white/40 to-transparent" />
        </div>

        {/* Slab 2 (Center Focal) */}
        <div
          className="relative z-10 w-44 h-60 rounded-3xl border border-[#D4B996]/50 bg-gradient-to-br from-white/[0.15] via-[#123C2D]/45 to-white/[0.04] backdrop-blur-md shadow-[0_28px_70px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between p-4"
          style={{ transform: 'rotate(7deg) skewY(-7deg)' }}
        >
          <div className="h-px w-full bg-gradient-to-r from-white/70 via-[#D4B996]/60 to-transparent" />
          <div className="h-px w-3/4 bg-gradient-to-r from-[#D4B996]/50 to-transparent" />
        </div>

        {/* Slab 3 (Foreground Right Bleeding Edge) */}
        <div
          className="absolute -right-4 bottom-2 w-40 h-48 rounded-3xl border border-[#D4B996]/45 bg-gradient-to-tr from-[#B54D28]/30 via-white/[0.08] to-transparent backdrop-blur-md shadow-2xl overflow-hidden"
          style={{ transform: 'rotate(-10deg) skewX(6deg)' }}
        >
          <div className="h-px w-full bg-gradient-to-r from-[#D4B996]/70 to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}
