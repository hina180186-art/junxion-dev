import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

const WHY_FOUNDER_LED = [
  {
    num: '01',
    title: 'Faster decisions.',
    desc: 'No relay between sales, project manager and developer.',
  },
  {
    num: '02',
    title: 'Clearer feedback.',
    desc: 'Your notes go straight to the person making the changes.',
  },
  {
    num: '03',
    title: 'One owner.',
    desc: 'If something needs fixing, you know who fixes it.',
  },
];

const HOW_I_WORK = [
  {
    num: '01',
    text: 'Replies within 24 hours',
  },
  {
    num: '02',
    text: 'Written scope before work starts',
  },
  {
    num: '03',
    text: 'Progress shared at set checkpoints',
  },
  {
    num: '04',
    text: 'You own the code, files and accounts at handover',
  },
];

const STUDIO_GOOD_FIT = [
  'You want a website or system that brings in business.',
  "You're ready to invest in doing it properly.",
  'You want a direct line to the builder.',
  'You give feedback and decide in reasonable time.',
];

const STUDIO_NOT_FIT = [
  'Price is your only filter.',
  'You want a template with your logo on it.',
  'You want ten stakeholders approving every colour.',
  'You need a 24/7 agency team on call.',
];

export function Studio() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Studio — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (#FAF8F3) */}
      <section className="relative bg-architectural-grid pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <FadeUp immediate>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
                STUDIO
              </span>

              <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-6">
                No account managers. Just the person{' '}
                <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                  building your project.
                </span>
              </SplitHeadline>

              <p className="font-body-fluid text-[#66615A] max-w-2xl">
                JUNXION is a founder-led digital studio. I design and build websites, apps and
                automation systems, and I&apos;m the person you speak to from the first call to
                launch day.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* WHY FOUNDER-LED (#0B0F0D SOLID OBSIDIAN BAND) */}
      <section className="py-24 md:py-32 bg-[#0B0F0D] text-[#FAF8F3] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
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
                <div className="h-full rounded-2xl bg-[#111614] border border-white/10 p-7 sm:p-8 space-y-4">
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
      <section className="py-24 md:py-32 bg-[#F2EDE2] border-b border-[#E6E0D4]">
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
                <div className="h-full rounded-2xl bg-white border border-[#E6E0D4] p-6 sm:p-7 flex flex-col justify-between gap-6">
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

      {/* FOUNDER BLOCK (#FAF8F3) */}
      <section className="py-24 md:py-32 bg-[#FAF8F3] border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-white border border-[#E6E0D4] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-15px_rgba(22,21,19,0.06)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm lg:max-w-none rounded-2xl overflow-hidden bg-[#161513] border border-[#E6E0D4] aspect-[3/4]">
                  <img
                    src="/images/founder-mohid.png"
                    alt="Mohid, Founder of JUNXION Digital Studio"
                    loading="lazy"
                    width={600}
                    height={800}
                    className="w-full h-full object-cover object-top"
                  />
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
                    I build custom websites, web apps, and WhatsApp automation systems designed to
                    convert.
                  </p>
                  <p className="text-[#66615A]">
                    My core stack is React, Next.js, TypeScript, Tailwind CSS, Supabase, and AI
                    creative workflows.
                  </p>
                  <p className="text-[#66615A]">
                    No bloated templates, no middlemen—just fast execution and direct communication
                    from day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE'RE FOR / NOT FOR (#F2EDE2) */}
      <section className="py-24 md:py-32 bg-[#F2EDE2] border-b border-[#E6E0D4]">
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
              <div className="h-full rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-5">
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
              <div className="h-full rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-5">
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

      {/* FINAL CTA (#FAF8F3) */}
      <section className="py-24 md:py-32 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#0B0F0D] border border-white/10 text-[#FAF8F3] px-6 py-14 sm:px-14 sm:py-20 text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <FadeUp>
                <h2 className="font-section-h2 text-[#FAF8F3] mb-4">
                  Ready to build directly with the{' '}
                  <span className="font-serif italic font-normal text-[#D4B996] lg:whitespace-nowrap">
                    person shipping it?
                  </span>
                </h2>
                <p className="font-body-fluid text-[#A3ABA7] mb-7">
                  Tell me what you need built. Expect a direct reply within 24 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3.5">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#B54D28] hover:bg-[#9A3F1F] text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
                  >
                    <span>Start a Project</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>

                  <Link
                    to="/work"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-[#FAF8F3] text-base font-semibold transition-colors duration-200"
                  >
                    <span>See the Work</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
