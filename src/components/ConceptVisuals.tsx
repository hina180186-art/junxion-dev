import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Check, Clock, Dumbbell, MapPin, ShieldCheck, Sparkles } from 'lucide-react';

interface ConceptMockupProps {
  id: string;
  showSampleTag?: boolean;
  viewportMode?: 'desktop' | 'mobile';
}

function SteelKhataPreview({
  showSampleTag,
  mobile,
}: {
  showSampleTag: boolean;
  mobile: boolean;
}) {
  return (
    <div className="w-full h-full bg-[#EAECE6] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
      <div
        className={`h-full rounded-2xl bg-white border border-[#E6E0D4] shadow-[0_18px_45px_-12px_rgba(11,15,13,0.12)] flex flex-col overflow-hidden transition-transform duration-500 group-hover:scale-[1.015] ${
          mobile ? 'w-[280px] mx-auto' : 'w-full'
        }`}
      >
        <div className="h-9 px-3.5 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#123C2D]" />
            <span className="font-mono text-[10px] font-semibold text-[#161513]">
              steelkhata.app
            </span>
          </div>
          {showSampleTag && (
            <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-[#E6F0EC] text-[#123C2D]">
              Sample data
            </span>
          )}
        </div>

        <div className={`flex-1 p-3.5 bg-[#FAF8F3] grid gap-3 min-h-0 ${mobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          {!mobile && (
            <div className="hidden sm:flex col-span-3 flex-col justify-between bg-[#0B0F0D] text-[#FAF8F3] rounded-xl p-2.5">
              <div className="space-y-1.5">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#123C2D] font-mono text-[9px] font-medium">
                  Stock Ledger
                </div>
                <div className="px-2.5 py-1.5 font-mono text-[9px] text-[#A3ABA7]">
                  Cash / Credit
                </div>
                <div className="px-2.5 py-1.5 font-mono text-[9px] text-[#A3ABA7]">
                  Branch Reports
                </div>
              </div>
              <div className="border-t border-white/10 pt-2 font-mono text-[8px] text-[#D4B996]">
                3 Yards Synced
              </div>
            </div>
          )}

          <div className={`${mobile ? 'col-span-1' : 'col-span-12 sm:col-span-9'} flex flex-col gap-2.5 min-h-0`}>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-white border border-[#E6E0D4] p-2">
                <span className="font-mono text-[8px] text-[#66615A] block">YARDS</span>
                <span className="font-sans text-xs font-bold text-[#161513]">03 Active</span>
              </div>
              <div className="rounded-lg bg-white border border-[#E6E0D4] p-2">
                <span className="font-mono text-[8px] text-[#66615A] block">CATALOG</span>
                <span className="font-sans text-xs font-bold text-[#B54D28]">Indexed</span>
              </div>
              <div className="rounded-lg bg-[#123C2D] p-2 text-[#FAF8F3]">
                <span className="font-mono text-[8px] text-[#D4B996] block">LEDGER</span>
                <span className="font-sans text-xs font-bold">Auto Sync</span>
              </div>
            </div>

            <div className="rounded-lg bg-white border border-[#E6E0D4] divide-y divide-[#E6E0D4] text-[10px]">
              {[
                { branch: 'Yard A · Structural', units: '120 units', badge: 'In Stock' },
                { branch: 'Yard B · Coil Bay', units: '85 units', badge: 'Verified' },
                { branch: 'Yard C · Dispatch', units: '64 units', badge: 'Pending' },
              ].map((row) => (
                <div key={row.branch} className="px-2.5 py-1.5 flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#161513] truncate">{row.branch}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[9px] text-[#66615A]">{row.units}</span>
                    <span className="hidden sm:inline font-mono text-[8px] px-1.5 py-0.5 rounded bg-[#FAF8F3] text-[#123C2D]">
                      {row.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex-1 rounded-lg bg-white border border-[#E6E0D4] p-2.5 flex flex-col justify-between min-h-[74px]">
              <div className="flex items-center justify-between font-mono text-[8px] text-[#66615A]">
                <span>DISPATCH VELOCITY</span>
                <span className="text-[#123C2D]">Sample Curve</span>
              </div>
              <svg viewBox="0 0 320 62" className="w-full h-12" aria-hidden="true">
                <path
                  d="M0,52 C44,38 82,46 128,28 C175,10 218,32 266,16 C290,10 308,14 320,8"
                  fill="none"
                  stroke="#123C2D"
                  strokeWidth="2.3"
                />
                <path
                  d="M0,52 C44,38 82,46 128,28 C175,10 218,32 266,16 C290,10 308,14 320,8 L320,62 L0,62 Z"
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

function InstaSkinPreview({
  showSampleTag,
  mobile,
}: {
  showSampleTag: boolean;
  mobile: boolean;
}) {
  return (
    <div className="w-full h-full bg-[#EDE4D5] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
      <div
        className={`h-full rounded-2xl bg-[#FAF8F3] border border-[#DFD4C2] p-4 sm:p-5 flex flex-col justify-between transition-transform duration-500 group-hover:scale-[1.015] shadow-[0_18px_45px_-12px_rgba(22,21,19,0.10)] ${
          mobile ? 'w-[280px] mx-auto' : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#E6E0D4] pb-2.5">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif italic text-sm font-medium text-[#161513]">InstaSkin</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#9A3F1F]">
              Clinic
            </span>
          </div>
          {showSampleTag && (
            <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-[#F2EDE2] text-[#66615A]">
              Sample data
            </span>
          )}
        </div>

        <div className={`grid gap-4 my-auto py-3 items-center ${mobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
          <div className={`${mobile ? 'col-span-1' : 'col-span-7'} space-y-2.5`}>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#9A3F1F] block">
              DERMATOLOGY · CONSULTATION
            </span>
            <p className="font-sans text-base sm:text-lg font-bold text-[#161513] leading-tight">
              Clarity on Care,{' '}
              <span className="font-serif italic font-normal text-[#123C2D]">Treatments</span> &amp;
              Booking
            </p>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {['Acne Care', 'Laser Tone', 'Barrier Repair'].map((tag, i) => (
                <span
                  key={tag}
                  className={`rounded-full px-2.5 py-0.5 text-[9px] font-medium ${
                    i === 0
                      ? 'bg-[#123C2D] text-[#FAF8F3]'
                      : 'bg-white border border-[#E6E0D4] text-[#66615A]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {!mobile && (
            <div className="col-span-5 h-32 rounded-2xl bg-gradient-to-b from-[#E5D7C3] to-[#D4C2AA] flex flex-col items-center justify-end p-3 relative overflow-hidden">
              <div className="absolute top-2.5 right-2.5 rounded-full bg-white/80 p-1.5">
                <Sparkles className="w-3 h-3 text-[#9A3F1F]" />
              </div>
              <svg viewBox="0 0 64 76" className="w-14 h-16" aria-hidden="true">
                <rect x="20" y="22" width="24" height="46" rx="6" fill="#FAF8F3" />
                <rect x="25" y="12" width="14" height="10" rx="2.5" fill="#B54D28" />
                <line x1="25" y1="36" x2="39" y2="36" stroke="#123C2D" strokeWidth="1.5" />
                <line x1="25" y1="42" x2="35" y2="42" stroke="#D4B996" strokeWidth="1.5" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#E6E0D4] pt-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-[#66615A]">
            <ShieldCheck className="w-3 h-3 text-[#123C2D]" /> Consultation Intake
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#B54D28] text-[#FAF8F3] font-mono text-[9px] font-semibold">
            <Calendar className="w-2.5 h-2.5" /> Book Visit
          </span>
        </div>
      </div>
    </div>
  );
}

function ApexArenaPreview({
  showSampleTag,
  mobile,
}: {
  showSampleTag: boolean;
  mobile: boolean;
}) {
  return (
    <div className="w-full h-full bg-[#141715] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
      <div
        className={`h-full rounded-2xl bg-[#0B0F0D] border border-white/15 p-4 sm:p-5 flex flex-col justify-between text-[#FAF8F3] transition-transform duration-500 group-hover:scale-[1.015] shadow-2xl ${
          mobile ? 'w-[280px] mx-auto' : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#A3ABA7]">
          <span className="inline-flex items-center gap-1.5 text-[#FAF8F3]">
            <Dumbbell className="w-3 h-3 text-[#B54D28]" /> APEX ARENA
          </span>
          {showSampleTag && <span className="text-[#D4B996]">Sample data</span>}
        </div>

        <div className="my-auto py-2 space-y-2.5">
          <p className="font-sans text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
            TRAIN WITH A CLEAR <span className="text-[#D4B996]">PLAN.</span>
          </p>
          <div className="flex flex-wrap gap-2 text-[9px] font-mono text-[#A3ABA7]">
            <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-1">
              <Clock className="w-2.5 h-2.5 text-[#D4B996]" /> 06:30 Strength Lab
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-1">
              18:00 HIIT Conditioning
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5 text-[10px]">
            <span className="font-mono text-[8px] text-[#D4B996] block">MONTHLY PASS</span>
            <span className="flex items-center gap-1 mt-1 font-medium">
              <Check className="w-3 h-3 text-[#D4B996]" /> Open Floor Access
            </span>
          </div>
          <div className="rounded-xl bg-[#B54D28] p-2.5 text-[10px]">
            <span className="font-mono text-[8px] text-[#FAF8F3]/85 block">COACHED TIER</span>
            <span className="font-bold block mt-1">Join Trial →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoyalMeridianPreview({
  showSampleTag,
  mobile,
}: {
  showSampleTag: boolean;
  mobile: boolean;
}) {
  return (
    <div className="w-full h-full bg-[#211C16] p-3.5 sm:p-5 flex items-center justify-center overflow-hidden">
      <div
        className={`h-full rounded-2xl bg-[#16130F] border border-[#D4B996]/30 flex flex-col overflow-hidden transition-transform duration-500 group-hover:scale-[1.015] shadow-2xl ${
          mobile ? 'w-[280px] mx-auto' : 'w-full'
        }`}
      >
        <div className="h-9 px-3.5 bg-[#0B0F0D] border-b border-white/10 flex items-center justify-between font-mono text-[9px] text-[#A3ABA7] shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[#D4B996]">
            <MapPin className="w-3 h-3" /> ROYAL MERIDIAN
          </span>
          <div className="flex items-center gap-2">
            {!mobile && (
              <span className="text-[#FAF8F3]/80 uppercase hidden sm:inline">
                Venue Spaces &amp; Inquiry
              </span>
            )}
            {showSampleTag && (
              <span className="px-2 py-0.5 rounded bg-white/10 text-[#FAF8F3] uppercase text-[8px]">
                Sample data
              </span>
            )}
          </div>
        </div>

        <div className={`relative flex-1 p-4 sm:p-5 flex ${mobile ? 'flex-col justify-between' : 'items-center justify-between'} gap-4 overflow-hidden`}>
          <svg
            viewBox="0 0 600 180"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-45"
          >
            <path
              d="M40,180 L40,75 A50,50 0 0,1 140,75 L140,180 M180,180 L180,65 A55,55 0 0,1 290,65 L290,180 M330,180 L330,65 A55,55 0 0,1 440,65 L440,180 M480,180 L480,75 A50,50 0 0,1 580,75 L580,180"
              fill="none"
              stroke="#D4B996"
              strokeOpacity="0.42"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 space-y-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D4B996] block">
              GRAND CELEBRATIONS &amp; EVENTS
            </span>
            <p className="font-serif text-xl sm:text-3xl text-[#FAF8F3] tracking-[0.04em]">
              THE ROYAL MERIDIAN
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[9px] font-mono text-[#D4B996]">
              <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5">
                Grand Ballroom
              </span>
              <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5">
                Courtyard Terrace
              </span>
            </div>
          </div>

          <div className={`relative z-10 rounded-xl bg-[#FAF8F3] text-[#161513] p-3 shadow-lg ${mobile ? 'w-full' : 'hidden sm:block w-48 shrink-0'}`}>
            <span className="font-mono text-[8px] uppercase text-[#B54D28] font-semibold block">
              DIRECT VENUE BRIEF
            </span>
            <p className="text-[11px] font-bold mt-0.5">Capacity &amp; Date Check</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#B54D28] text-[#FAF8F3] font-mono text-[8px] font-semibold">
              Send Inquiry →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConceptMockup({
  id,
  showSampleTag = true,
  viewportMode = 'desktop',
}: ConceptMockupProps) {
  const mobile = viewportMode === 'mobile';

  if (id === 'steelkhata-ai') {
    return <SteelKhataPreview showSampleTag={showSampleTag} mobile={mobile} />;
  }
  if (id === 'insta-skin-clinic') {
    return <InstaSkinPreview showSampleTag={showSampleTag} mobile={mobile} />;
  }
  if (id === 'apex-arena-gym') {
    return <ApexArenaPreview showSampleTag={showSampleTag} mobile={mobile} />;
  }
  return <RoyalMeridianPreview showSampleTag={showSampleTag} mobile={mobile} />;
}

/**
 * CSS + SVG only Frosted Glass Architectural Slabs (zero Three.js)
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

        <div
          className="absolute left-6 top-6 w-40 h-52 rounded-3xl border border-[#D4B996]/40 bg-gradient-to-br from-[#123C2D]/60 via-white/[0.06] to-transparent backdrop-blur-md shadow-2xl overflow-hidden"
          style={{ transform: 'rotate(-14deg) skewY(-6deg)' }}
        >
          <div className="h-px w-full bg-gradient-to-r from-[#D4B996]/80 via-white/40 to-transparent" />
        </div>

        <div
          className="relative z-10 w-44 h-60 rounded-3xl border border-[#D4B996]/50 bg-gradient-to-br from-white/[0.15] via-[#123C2D]/45 to-white/[0.04] backdrop-blur-md shadow-[0_28px_70px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between p-4"
          style={{ transform: 'rotate(7deg) skewY(-7deg)' }}
        >
          <div className="h-px w-full bg-gradient-to-r from-white/70 via-[#D4B996]/60 to-transparent" />
          <div className="h-px w-3/4 bg-gradient-to-r from-[#D4B996]/50 to-transparent" />
        </div>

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
