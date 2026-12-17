import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';
import { trackEvent } from '../lib/analytics';

const WHY_FOUNDER_LED = [
  {
    num: '01',
    title: 'Faster decisions.',
    desc: 'No relay between sales, project manager and developer.',
  },
  {
    num: '02',
    title: 'Clearer feedback.',
    desc: 'Your notes go straight to the builder making the updates.',
  },
  {
    num: '03',
    title: 'One accountable owner.',
    desc: 'Direct visibility across architecture, interface design, and launch.',
  },
];

const HOW_I_WORK = [
  {
    num: '01',
    text: 'Direct communication from kickoff to launch',
  },
  {
    num: '02',
    text: 'Written scope before work starts',
  },
  {
    num: '03',
    text: 'Live progress shared at agreed checkpoints',
  },
  {
    num: '04',
    text: 'Clean handover of agreed deliverables',
  },
];

const STUDIO_GOOD_FIT = [
  'You want a website or system built around clear business goals.',
  'You value thoughtful design and clean engineering over shortcuts.',
  'You prefer working directly with the person building the product.',
  'You can share timely feedback during project checkpoints.',
];

const STUDIO_NOT_FIT = [
  'Price is your only selection criteria.',
  'You want an off-the-shelf template with minor swaps.',
  'You require large multi-department committees per review.',
  'You need round-the-clock agency retainer staffing.',
];

const STACK_PILLS = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'WhatsApp Flows'];

export function Studio() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Studio — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-4">
                STUDIO
              </span>

              <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-6">
                No account managers. Just the person{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  building your project.
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-[#66615A] max-w-2xl">
                JUNXION is a founder-led digital studio. I partner with business owners to design and
                build websites, web apps, and WhatsApp automation with direct accountability from the
                first conversation to launch.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* WHY FOUNDER-LED (#0B0F0D OBSIDIAN BAND WITH EMERALD & TERRACOTTA AMBIENT LIGHTING) */}
      <section className="relative overflow-hidden py-20 md:py-24 bg-[#0B0F0D] text-[#FAF8F3] border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.5),transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.22),transparent_70%)] blur-2xl"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block mb-3">
              WHY FOUNDER-LED
            </span>
            <SplitHeadline as="h2" className="font-section-h2 text-[#FAF8F3]">
              Direct execution,{' '}
              <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                zero handoffs.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_FOUNDER_LED.map((item, idx) => (
              <FadeUp key={item.num} delay={idx * 0.05}>
                <div className="h-full rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-7 sm:p-8 space-y-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4B996] block">
                    {item.num}
                  </span>
                  <h3 className="font-sans text-xl font-bold text-[#FAF8F3]">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#A3ABA7] leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* HOW I WORK (4-CARD STRIP ON #F2EDE2) */}
      <section className="py-20 md:py-24 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-3">
              HOW I WORK
            </span>
            <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
              Clear expectations from{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                day one.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_I_WORK.map((step, idx) => (
              <FadeUp key={step.num} delay={idx * 0.04}>
                <div className="h-full rounded-[22px] bg-white border border-[#E6E0D4] p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium">
                    {step.num}
                  </span>
                  <p className="font-sans text-base sm:text-lg font-semibold text-[#161513] leading-snug">
                    {step.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* UNIFIED FOUNDER ARCH PORTRAIT BLOCK (#FAF8F3) */}
      <section className="py-20 md:py-24 bg-[#FAF8F3] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-[26px] bg-white border border-[#E6E0D4] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-15px_rgba(22,21,19,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-[360px] lg:mx-0">
                  <div className="relative overflow-hidden rounded-t-full rounded-b-[28px] border border-[#D4B996]/70 bg-[#0B0F0D] p-2.5 shadow-[0_24px_60px_-15px_rgba(11,15,13,0.18)]">
                    <div className="relative overflow-hidden rounded-t-full rounded-b-[22px]">
                      <img
                        src="/images/founder-mohid.png"
                        alt="Mohid, Founder of JUNXION Digital Studio"
                        loading="lazy"
                        width={377}
                        height={512}
                        className="w-full aspect-[3/4] object-cover object-top"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[#FAF8F3] backdrop-blur-md">
                      <div className="text-xs sm:text-sm font-semibold">
                        Mohid <span className="text-[#D4B996]">·</span>{' '}
                        <span className="font-normal text-[#FAF8F3]/85">
                          Founder &amp; Lead Builder
                        </span>
                      </div>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B54D28] font-medium block mb-3">
                    MEET THE FOUNDER
                  </span>
                  <h2 className="font-section-h2 text-[#161513]">Mohid, Founder</h2>
                </div>

                <div className="space-y-4 font-body-fluid text-[#161513] pt-2 border-t border-[#E6E0D4]">
                  <p>
                    I design and engineer custom websites, web applications, and automated WhatsApp
                    workflows focused on turning attention into qualified business enquiries.
                  </p>
                  <p className="text-[#66615A]">
                    No bloated templates, no middlemen—just thoughtful product direction paired with
                    clean code and direct founder collaboration.
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#66615A] block mb-3">
                    CORE TOOLKIT
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {STACK_PILLS.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[#E6E0D4] bg-[#FAF8F3] px-3.5 py-1.5 font-mono text-xs text-[#161513]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO FIT (#F2EDE2) */}
      <section className="py-20 md:py-24 bg-[#F2EDE2] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A3F1F] font-medium block mb-3">
              STUDIO FIT
            </span>
            <SplitHeadline as="h2" className="font-section-h2 text-[#161513]">
              Clear fit means{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                better work.
              </span>
            </SplitHeadline>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FadeUp>
              <div className="h-full rounded-[22px] bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-5">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.16em] text-[#123C2D] font-medium px-3 py-1 rounded-full bg-[#E6F0EC]">
                  IDEAL PARTNERSHIP
                </span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#161513]">
                  A good fit if…
                </h3>
                <ul className="space-y-3.5 pt-2 border-t border-[#E6E0D4]">
                  {STUDIO_GOOD_FIT.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#161513]">
                      <Check
                        className="w-4 h-4 text-[#123C2D] shrink-0 mt-1"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.06}>
              <div className="h-full rounded-[22px] bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-5">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.16em] text-[#66615A] font-medium px-3 py-1 rounded-full bg-[#F2EDE2] border border-[#E6E0D4]">
                  NOT THE RIGHT MATCH
                </span>
                <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#161513]">
                  Probably not a fit if…
                </h3>
                <ul className="space-y-3.5 pt-2 border-t border-[#E6E0D4]">
                  {STUDIO_NOT_FIT.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#66615A]">
                      <X
                        className="w-4 h-4 text-[#B54D28] shrink-0 mt-1"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* COMPACT DARK FINAL CTA MATCHING HOME SECTION 8 (#FAF8F3) */}
      <section className="py-16 md:py-20 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#0B0F0D] px-7 py-10 text-[#FAF8F3] shadow-[0_28px_70px_-20px_rgba(11,15,13,0.45)] md:px-12 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(18,60,45,0.6),transparent_70%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(181,77,40,0.32),transparent_70%)] blur-2xl"
            />

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4B996]">
                  DIRECT COLLABORATION
                </p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-[-0.03em] leading-[1.12] text-[#FAF8F3] sm:text-3xl lg:text-[36px]">
                  Ready to build directly with the{' '}
                  <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                    person shipping it?
                  </span>
                </h2>
                <p className="mt-2 text-sm text-[#A3ABA7]">
                  Share what you need built for honest feedback and tailored next steps.
                </p>
              </div>

              <div className="mt-6 flex shrink-0 flex-wrap items-center gap-3 lg:mt-0">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'studio_cta' })}
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#B54D28] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E3F1E]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/work"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-white/15"
                >
                  <span>See the Work</span>
                  <ArrowRight className="h-4 w-4 text-[#D4B996]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
