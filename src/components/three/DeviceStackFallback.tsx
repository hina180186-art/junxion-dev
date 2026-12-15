/**
 * Lightweight zero-WebGL static fallback used on mobile (< 1024px), reduced motion,
 * Save-Data, offline WebGL, and during Suspense load (reserves matching height).
 */
export function DeviceStackFallback() {
  return (
    <div className="w-full h-full min-h-[440px] rounded-[20px] bg-gradient-to-br from-[#F2EDE2] via-[#FAF8F3] to-[#F2EDE2] border border-[#E6E0D4] p-5 sm:p-7 flex flex-col justify-center items-center relative overflow-hidden">
      <div className="w-full max-w-xl rounded-2xl bg-white border border-[#E6E0D4] shadow-[0_24px_60px_-18px_rgba(11,15,13,0.16)] overflow-hidden">
        <div className="h-9 px-4 bg-[#FAF8F3] border-b border-[#E6E0D4] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E6E0D4]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#C81E1E]" />
          </div>
          <span className="font-mono text-xs text-[#66615A]">steelkhata.sample // dashboard</span>
          <span className="font-mono text-xs uppercase px-2 py-0.5 rounded bg-[#F2EDE2] border border-[#E6E0D4] text-[#66615A]">
            Sample data
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF8F3]">
          <div className="rounded-xl bg-white border border-[#E6E0D4] p-3">
            <span className="font-mono text-xs text-[#66615A] block">YARDS</span>
            <span className="font-sans text-sm font-bold text-[#161513]">03 Active</span>
          </div>
          <div className="rounded-xl bg-white border border-[#E6E0D4] p-3">
            <span className="font-mono text-xs text-[#66615A] block">SKUS</span>
            <span className="font-sans text-sm font-bold text-[#B54D28]">Indexed</span>
          </div>
          <div className="rounded-xl bg-[#123C2D] p-3 text-[#FAF8F3]">
            <span className="font-mono text-xs text-[#D4B996] block">SYNC</span>
            <span className="font-sans text-sm font-bold">Auto</span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-center">
        Interactive 3D view loads on desktop browsers (≥ 1024px)
      </div>
    </div>
  );
}
