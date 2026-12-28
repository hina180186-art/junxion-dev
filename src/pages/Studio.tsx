import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
import { COORDINATES_LABEL, ServiceCrosshairs } from '../components/services/ServicePageParts';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { trackEvent } from '../lib/analytics';

const HERO_METRICS = [
  { value: '04', label: 'In-House Specialists' },
  { value: '24h', label: 'Direct Replies' },
  { value: 'Fixed', label: 'Written Quotes' },
  { value: '100%', label: 'Full Ownership' },
] as const;

const MOHID_SKILLS = ['Custom Code', 'WordPress', 'Shopify', 'WhatsApp Systems'] as const;

const SPECIALISTS = [
  {
    name: 'Mehmad',
    role: 'SEO Specialist',
    image: '/images/team/mehmad.png',
    alt: 'Mehmad — SEO Specialist at JUNXION Digital Studio',
    bio: 'Directing on-page optimization, technical search architecture, and keyword strategy to outrank competition.',
    skills: ['On-Page SEO', 'Off-Page SEO', 'Keywords'],
  },
  {
    name: 'Mahroo',
    role: 'Local SEO & Google Growth',
    image: '/images/team/mahroo.png',
    alt: 'Mahroo — Local SEO and Google Growth Specialist at JUNXION Digital Studio',
    bio: 'Optimizing Google Business Profiles, Maps 3-pack rankings, and local search visibility for regional businesses.',
    skills: ['Local SEO', 'Google Maps', 'GMB Growth'],
  },
  {
    name: 'Meerab',
    role: 'Brand & Creative Designer',
    image: '/images/team/meerab.png',
    alt: 'Meerab — Brand and Creative Designer at JUNXION Digital Studio',
    bio: 'Crafting memorable logo identities, complete brand kits, and high-retention AI UGC video ad creatives.',
    skills: ['Logo Design', 'Brand Kits', 'AI UGC Ads'],
  },
] as const;

const HOW_WE_WORK = [
  {
    num: '01',
    title: 'Fixed Written Quote',
    desc: 'Clear scope, fixed pricing, and exact deliverables before any work begins.',
  },
  {
    num: '02',
    title: 'Visual Preview',
    desc: 'Approve clean visual previews and mobile layouts before the final build starts.',
  },
  {
    num: '03',
    title: 'In-House Build',
    desc: 'Code, SEO, and assets crafted entirely by our 4-person team under one roof.',
  },
  {
    num: '04',
    title: 'Clean Handover',
    desc: 'Live launch with full 100% ownership of source code, domains, and accounts.',
  },
] as const;

const PROMISES = [
  {
    title: 'Direct Line',
    desc: 'Talk directly to Mohid and the team—never an outsourced manager.',
  },
  {
    title: 'Zero Outsourcing',
    desc: 'Every pixel, keyword, and line of code is produced right here in our studio.',
  },
  {
    title: '100% Ownership',
    desc: 'You own every file, domain, and account from day one.',
  },
] as const;

const TECH_STACK = [
  'React & TypeScript',
  'Tailwind CSS',
  'WordPress',
  'Shopify',
  'Google Search & Maps',
  'Cloudflare',
  'WhatsApp Business',
] as const;

const STUDIO_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Studio', item: 'https://junxion.dev/studio' },
  ],
};

export function Studio() {
  const reducedMotion = useReducedMotion();
  const whatsappHref =
    getWhatsappUrl('Hi JUNXION, I would like to discuss a project directly with the team.') ??
    SITE_CONFIG.whatsappDirectUrl;

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Studio | Meet Our 4-Person In-House Team — JUNXION Gujranwala"
        description="A tight-knit 4-person digital studio in Gujranwala engineering custom websites, Google SEO, and ad creatives directly with business owners. Zero outsourcing."
        jsonLd={STUDIO_BREADCRUMB_SCHEMA}
      />

      {/* 1. HERO SECTION (Dark Obsidian #141512) */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-8 text-pureWhite sm:pb-20 sm:pt-12">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-electricLime/[0.11] blur-[130px]"
        />
        <ServiceCrosshairs />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top coordinate rail */}
          <div className="mb-10 flex items-center justify-end">
            <span className="font-mono text-[11px] tracking-[0.14em] text-pureWhite/45">
              {COORDINATES_LABEL}
            </span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-electricLime shadow-[0_0_8px_#D7F36A]"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/85">
                STUDIO · GUJRANWALA
              </span>
            </div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, ease: JUNXION_EASE }}
              className="mt-5 font-display text-[clamp(2.55rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-pureWhite"
            >
              A tight-knit studio.
              <br />
              <span className="font-serif italic font-normal text-electricLime">
                Zero outsourcing.
              </span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.08,
                ease: JUNXION_EASE,
              }}
              className="mt-5 max-w-2xl text-[15px] leading-[1.65] text-pureWhite/70 sm:text-base"
            >
              A dedicated 4-person in-house team in Gujranwala engineering custom websites, Google
              rankings, and ad creatives directly with business owners. No middlemen, no hidden
              retainers.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.14,
                ease: JUNXION_EASE,
              }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/contact"
                onClick={() => trackEvent('cta_start_project', { location: 'studio_hero' })}
                className="btn-shine-sweep group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink shadow-limeGlow transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <span>Start Your Project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_whatsapp', { location: 'studio_hero' })}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:border-electricLime/50 hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="border-y border-white/10 bg-[#181915]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-white/[0.07] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {HERO_METRICS.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: JUNXION_EASE,
                }}
                className={`py-6 text-center sm:py-7 ${idx % 2 === 1 ? 'border-l border-white/[0.07] sm:border-l-0' : ''}`}
              >
                <p className="font-display text-2xl font-bold tracking-tight text-pureWhite sm:text-3xl">
                  {m.value}
                </p>
                <p className="mt-1 text-xs font-medium text-pureWhite/55">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TEAM SECTION (Warm Cream #F4F1E9) */}
      <section className="bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">
              — THE TEAM
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              Four specialists. One roof.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
              We handle every line of code, pixel, and keyword together. You work directly with the
              creators.
            </p>
          </div>

          {/* Top Full-Width Founder Card — Muhammad Mohid */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.6, ease: JUNXION_EASE }}
            className="group relative mt-10 overflow-hidden rounded-[26px] border border-white/10 bg-ink text-pureWhite shadow-floating"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electricLime/[0.1] blur-[100px] transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12">
              {/* Waist-up Portrait */}
              <div className="relative overflow-hidden bg-[#1b1c18] md:col-span-5">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/images/director-mohid-480.avif 480w, /images/director-mohid-960.avif 960w"
                    sizes="(max-width: 767px) 100vw, 42vw"
                  />
                  <source
                    type="image/webp"
                    srcSet="/images/director-mohid-480.webp 480w, /images/director-mohid-960.webp 960w"
                    sizes="(max-width: 767px) 100vw, 42vw"
                  />
                  <img
                    src="/images/director-mohid-960.webp"
                    alt="Muhammad Mohid — Founder & Creative Technical Director at JUNXION Digital Studio"
                    width={960}
                    height={1304}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] md:aspect-auto md:min-h-[380px] lg:max-h-[440px]"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent"
                />
                <div className="absolute bottom-4 right-4 rounded-[12px] border border-white/15 bg-ink/80 px-3.5 py-2 backdrop-blur-md">
                  <p className="text-xs font-semibold leading-tight text-pureWhite">Direct Line</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-pureWhite/65">
                    Led personally by Mohid
                  </p>
                </div>
              </div>

              {/* Bio & Skills */}
              <div className="flex flex-col justify-center p-7 sm:p-10 md:col-span-7 lg:p-12">
                <h3 className="font-display text-2xl font-bold tracking-tight text-pureWhite sm:text-3xl lg:text-[2.15rem]">
                  Muhammad Mohid
                </h3>
                <p className="mt-1.5 text-sm font-medium text-electricLime/90">
                  Founder &amp; Creative Technical Director
                </p>
                <p className="mt-4 max-w-xl text-sm leading-[1.7] text-pureWhite/70 sm:text-[15px]">
                  Leading technical architecture, custom code, WordPress, Shopify, and WhatsApp
                  automation. Scoping and managing every project personally from first message to
                  handover.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {MOHID_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-medium text-pureWhite/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* 3-Column Specialists Row */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECIALISTS.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: JUNXION_EASE,
                }}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-ink text-pureWhite shadow-card transition-colors duration-300 hover:border-electricLime/40"
              >
                <div className="relative overflow-hidden bg-[#1b1c18]">
                  <img
                    src={member.image}
                    alt={member.alt}
                    width={895}
                    height={1120}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/4.35] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 pt-5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-pureWhite">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-electricLime/85">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-pureWhite/68">{member.bio}</p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium text-pureWhite/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK (Dark Obsidian #141512) */}
      <section className="relative overflow-hidden bg-ink py-16 text-pureWhite sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electricLime/90">
              — PROCESS
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-pureWhite">
              Simple, written, and transparent.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {HOW_WE_WORK.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: JUNXION_EASE,
                }}
                className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-electricLime/40 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-electricLime/[0.09] blur-[60px] transition-opacity duration-300 group-hover:bg-electricLime/[0.15]"
                />
                <span className="relative font-mono text-2xl font-bold tracking-tight text-electricLime/90 tabular-nums">
                  {step.num}
                </span>
                <h3 className="relative mt-4 font-display text-xl font-bold text-pureWhite sm:text-2xl">
                  {step.title}
                </h3>
                <p className="relative mt-2.5 max-w-md text-sm leading-relaxed text-pureWhite/68 sm:text-[15px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROMISES & TOOLS (Pure White #FFFFFF) */}
      <section className="border-t border-borderNeutral bg-pureWhite py-16 text-ink sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-borderNeutral md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROMISES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: JUNXION_EASE,
                }}
                className={`py-6 md:py-2 ${
                  idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                }`}
              >
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 border-t border-borderNeutral pt-10">
            {TECH_STACK.map((tech, idx) => (
              <motion.span
                key={tech}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : idx * 0.035,
                  ease: JUNXION_EASE,
                }}
                className="inline-flex items-center rounded-full bg-ink px-4 py-2 font-mono text-[11px] font-medium text-pureWhite"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER (Electric Lime #D7F36A) */}
      <section className="bg-electricLime py-14 text-ink sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                Ready to work directly with the team building your site?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                Tell us about your project or chat on WhatsApp. We reply within 24 hours with a
                clear fixed quote.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] border border-ink/10 bg-ink p-6 text-pureWhite shadow-floating sm:p-7">
                <Link
                  to="/contact"
                  onClick={() => trackEvent('cta_start_project', { location: 'studio_bottom_cta' })}
                  className="btn-shine-sweep group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-pureWhite px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-electricLime"
                >
                  <span>Get Free Written Quote</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'studio_bottom_cta' })}
                  className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:border-electricLime/50 hover:text-electricLime"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-80" strokeWidth={1.8} aria-hidden="true" />
                </a>

                <p className="mt-4 text-center font-mono text-[11px] text-pureWhite/55">
                  {SITE_CONFIG.email} · {SITE_CONFIG.whatsappDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
