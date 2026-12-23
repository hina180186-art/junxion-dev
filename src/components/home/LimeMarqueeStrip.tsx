const MARQUEE_TAGS = [
  '#SHOPIFY',
  '#WORDPRESS',
  '#CUSTOM-CODE',
  '#WEB-APPS',
  '#AI-WHATSAPP-BOTS',
  '#BRANDING',
  '#SEO',
  '#AI-UGC-ADS',
] as const;

export function LimeMarqueeStrip() {
  return (
    <div
      aria-label="Capabilities marquee"
      className="lime-marquee-wrap lime-bar-sheen relative overflow-hidden border-y border-ink/20 bg-electricLime py-3 sm:py-4 select-none"
    >
      {/* Subtle frosted diagonal glass glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0.22) 64%, rgba(255,255,255,0) 100%)',
        }}
      />

      <div className="animate-lime-marquee relative flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
          >
            {MARQUEE_TAGS.map((tag) => (
              <div key={`${dup}-${tag}`} className="flex shrink-0 items-center gap-3 sm:gap-4">
                <span className="inline-flex items-center rounded-full border border-ink/15 bg-pureWhite/35 px-3.5 py-1 font-mono text-xs font-bold tracking-[0.1em] text-ink backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-sm">
                  {tag}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-ink/70"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
