import { Clock3, FileText, ShieldCheck, type LucideIcon } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface PromiseTile {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const PROMISE_TILES: PromiseTile[] = [
  {
    title: '24h Reply',
    desc: 'Direct response on WhatsApp or email.',
    icon: Clock3,
  },
  {
    title: 'Fixed Written Quote',
    desc: 'Scope and price locked before kickoff.',
    icon: FileText,
  },
  {
    title: '100% Ownership',
    desc: 'Website, code, domain & logins stay in your name.',
    icon: ShieldCheck,
  },
];

export function LeadershipPromisesSection() {
  return (
    <section
      id="leadership-promises"
      aria-labelledby="leadership-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-softGraphite py-14 text-pureWhite sm:py-16 lg:py-24"
    >
      {/* Ambient Electric Lime glass glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-electricLime/[0.13] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-electricLime/[0.07] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Real 4:5 Director Portrait with Electric Lime Aura */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0 lg:max-w-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[34px] bg-electricLime/25 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[26px] border border-electricLime/45 bg-ink shadow-[0_26px_64px_-20px_rgba(0,0,0,0.65)] sm:rounded-[30px]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                    sizes="(max-width: 1023px) 90vw, 420px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                    sizes="(max-width: 1023px) 90vw, 420px"
                  />
                  <img
                    src="/images/director-mohid-960.webp"
                    alt="Mr. Mohid, Creative and Technical Director at JUNXION Digital Studio"
                    width={960}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </picture>
                <div className="border-t border-white/15 bg-ink/85 px-5 py-4 backdrop-blur-xl sm:px-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold leading-snug text-pureWhite">
                        {SITE_CONFIG.directorName}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-pureWhite/80">
                        Creative &amp; Technical Director · Gujranwala, Pakistan
                      </p>
                    </div>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-electricLime shadow-[0_0_10px_rgba(215,243,106,0.9)]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy + 3 Frosted-Glass Promise Tiles */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
              — Studio Direction
            </p>
            <h2
              id="leadership-heading"
              className="mt-3 font-display font-bold tracking-[-0.03em] text-pureWhite"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Real people. Written promises.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-pureWhite/80 sm:text-lg">
              Every project is led directly by JUNXION from the first WhatsApp message to launch
              day. Clear scope upfront, honest answers, and everything handed over cleanly in your
              name.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PROMISE_TILES.map(({ title, desc, icon: Icon }) => (
                <div
                  key={title}
                  className="group relative overflow-hidden rounded-[22px] border border-white/12 bg-white/[0.055] p-5 backdrop-blur-xl transition-[border-color,background-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-electricLime/55 hover:bg-electricLime/[0.08] hover:shadow-[0_18px_40px_-14px_rgba(215,243,106,0.28)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-electricLime/20 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-electricLime/35 bg-electricLime/15 text-electricLime transition-colors group-hover:bg-electricLime group-hover:text-ink">
                    <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-4 font-display text-lg font-bold tracking-tight text-pureWhite">
                    {title}
                  </h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-pureWhite/75">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
