import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { JUNXION_EASE, useReducedMotion } from '../components/MotionPrimitives';
import { COORDINATES_LABEL, ServiceCrosshairs } from '../components/services/ServicePageParts';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  type BudgetCurrency,
  getWhatsappUrl,
  SITE_CONFIG,
} from '../config/site';
import { submitWeb3FormsBrief } from '../lib/submitBrief';
import { trackEvent } from '../lib/analytics';

const QUOTE_SERVICES = [
  'Custom Website',
  'WordPress Website',
  'Shopify Store',
  'SEO & Google Growth',
  'AI UGC Video Ads',
  'Branding & Logo',
] as const;

const TIMELINE_STEPS = [
  {
    num: '01.',
    title: 'Submit Details',
    desc: 'Send your project scope via the form above or message us on WhatsApp.',
  },
  {
    num: '02.',
    title: '24h Review & Call',
    desc: 'We review your requirements and follow up with quick clarifying questions.',
  },
  {
    num: '03.',
    title: 'Fixed Written Scope',
    desc: 'You receive an exact price, timeline, and written agreement—no surprise fees.',
  },
] as const;

const CONTACT_FAQS = [
  {
    q: 'How fast will I receive my quote?',
    a: 'Within 24 hours on business days. Most simple scopes receive a clear written quote the same day.',
  },
  {
    q: 'Do I need to have my content ready before contacting you?',
    a: 'Not at all. Tell us about your business and goals—we can guide your page structure, copy, and visual layout together.',
  },
  {
    q: 'Can we jump on a call or WhatsApp video?',
    a: 'Absolutely. Once you share the brief, we can schedule a quick WhatsApp call or Google Meet to walk through everything.',
  },
  {
    q: 'Is there any obligation after getting a quote?',
    a: 'None. Our written quotes and initial consultations are 100% free with zero pressure.',
  },
] as const;

const CONTACT_BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://junxion.dev/contact' },
  ],
};

function resolveInitialServices(param: string | null): string[] {
  const normalized = (param ?? '').trim().toLowerCase();
  if (!normalized) return ['Custom Website'];
  const map: Record<string, string> = {
    custom: 'Custom Website',
    'custom-websites': 'Custom Website',
    wordpress: 'WordPress Website',
    'wordpress-websites': 'WordPress Website',
    shopify: 'Shopify Store',
    'shopify-stores': 'Shopify Store',
    seo: 'SEO & Google Growth',
    'seo-google-growth': 'SEO & Google Growth',
    ads: 'AI UGC Video Ads',
    'ai-ugc-ads': 'AI UGC Video Ads',
    brand: 'Branding & Logo',
    branding: 'Branding & Logo',
    'branding-logo': 'Branding & Logo',
  };
  return [map[normalized] ?? 'Custom Website'];
}

const quoteFormSchema = z.object({
  services: z.array(z.string()).min(1, 'Please select at least one service.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/[^0-9]/g, '');
        return digits.length >= 7 && digits.length <= 15;
      },
      { message: 'Please enter a valid WhatsApp number.' }
    ),
  details: z.string().trim().optional(),
  budget: z.string().optional(),
  botcheck: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export function Contact() {
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const [currency, setCurrency] = useState<BudgetCurrency>('PKR');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'
  >('idle');

  const initialServices = useMemo(
    () => resolveInitialServices(searchParams.get('service')),
    [searchParams]
  );

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    mode: 'onSubmit',
    defaultValues: {
      services: initialServices,
      name: '',
      whatsapp: '',
      details: '',
      budget: '',
      botcheck: '',
    },
  });

  const selectedServices = watch('services') ?? [];
  const selectedBudget = watch('budget') ?? '';
  const nameVal = watch('name') ?? '';
  const whatsappVal = watch('whatsapp') ?? '';
  const detailsVal = watch('details') ?? '';

  useEffect(() => {
    if (!copiedEmail) return;
    const t = window.setTimeout(() => setCopiedEmail(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedEmail]);

  useEffect(() => {
    if (!copiedPhone) return;
    const t = window.setTimeout(() => setCopiedPhone(false), 2000);
    return () => window.clearTimeout(t);
  }, [copiedPhone]);

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const handleCurrencyChange = (next: BudgetCurrency) => {
    if (next === currency) return;
    setCurrency(next);
    setValue('budget', '');
  };

  const toggleService = (service: string) => {
    const exists = selectedServices.includes(service);
    const next = exists
      ? selectedServices.filter((item) => item !== service)
      : [...selectedServices, service];
    setValue('services', next, { shouldValidate: Boolean(errors.services) });
  };

  const copyValue = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    if (type === 'email') setCopiedEmail(true);
    else setCopiedPhone(true);
  };

  const directWhatsappHref =
    getWhatsappUrl('Hi JUNXION, I would like to request a written quote for my project.') ??
    SITE_CONFIG.whatsappDirectUrl;

  const prefilledWhatsappHref = useMemo(() => {
    const lines = [
      'Hi JUNXION, here is my quote request:',
      selectedServices.length > 0 ? `Services: ${selectedServices.join(', ')}` : '',
      nameVal.trim() ? `Name: ${nameVal.trim()}` : '',
      whatsappVal.trim() ? `WhatsApp: +92 ${whatsappVal.trim()}` : '',
      selectedBudget ? `Budget (${currency}): ${selectedBudget}` : '',
      detailsVal.trim() ? `Project: ${detailsVal.trim()}` : '',
    ].filter(Boolean);
    return getWhatsappUrl(lines.join('\n')) ?? directWhatsappHref;
  }, [selectedServices, nameVal, whatsappVal, selectedBudget, currency, detailsVal, directWhatsappHref]);

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitStatus('submitting');
    const fullPhone = values.whatsapp.trim().startsWith('+')
      ? values.whatsapp.trim()
      : `+92 ${values.whatsapp.trim()}`;

    const messageLines = [
      `Services: ${values.services.join(', ')}`,
      `Name: ${values.name.trim()}`,
      `WhatsApp: ${fullPhone}`,
      `Budget (${currency}): ${values.budget || 'Not specified'}`,
      values.details?.trim() ? `Project Details: ${values.details.trim()}` : '',
    ].filter(Boolean);

    const result = await submitWeb3FormsBrief({
      subject: `New JUNXION Quote Request — ${values.name.trim()}`,
      name: values.name.trim(),
      whatsapp: fullPhone,
      services: values.services.join(', '),
      budget: values.budget ? `${values.budget} (${currency})` : 'Not specified',
      message: messageLines.join('\n'),
      botcheck: values.botcheck,
    });

    if (result.status === 'success' || result.status === 'honeypot') {
      setSubmitStatus('success');
      trackEvent('brief_submit', { currency, step_mode: 'quote_hub' });
    } else if (result.status === 'unconfigured') {
      setSubmitStatus('unconfigured');
    } else {
      setSubmitStatus('error');
    }
  };

  const handleReset = () => {
    reset({
      services: ['Custom Website'],
      name: '',
      whatsapp: '',
      details: '',
      budget: '',
      botcheck: '',
    });
    setSubmitStatus('idle');
  };

  return (
    <div className="bg-ink text-pureWhite">
      <SeoHead
        title="Contact | Get a Fixed Written Quote — JUNXION Studio"
        description="Tell us about your business in 30 seconds. Get a clear fixed written quote within 24 hours from our 4-person studio in Gujranwala."
        jsonLd={CONTACT_BREADCRUMB_SCHEMA}
      />

      {/* 1. HERO SECTION (Dark Obsidian #141512) */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-8 text-pureWhite sm:pb-20 sm:pt-12">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-electricLime/[0.11] blur-[130px]"
        />
        <ServiceCrosshairs />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                CONTACT · GET A QUOTE
              </span>
            </div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, ease: JUNXION_EASE }}
              className="mt-5 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-pureWhite"
            >
              Get your exact price
              <br />
              <span className="font-serif italic font-normal text-electricLime">in writing.</span>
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
              Tell us about your business in 30 seconds. We reply within 24 hours with a clear
              fixed price, timeline, and honest recommendation.
            </motion.p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-pureWhite/75 sm:text-sm">
              {['Fixed written quotes', '24-hour response', 'Direct line to team'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2.5} aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE QUOTE HUB (Warm Cream #F4F1E9) */}
      <section className="bg-warmCanvas py-16 text-ink sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">
              — INTERACTIVE QUOTE
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              Interactive Quote Hub.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
              We handle every line of code, pixel, and keyword together. You work directly with the
              creators.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN: Direct Contact & Studio Hub + Minimal Dark Map Card */}
            <aside className="space-y-5 lg:col-span-5">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.55, ease: JUNXION_EASE }}
                className="rounded-[24px] border border-white/10 bg-ink p-6 text-pureWhite shadow-floating sm:p-7"
              >
                <h3 className="font-display text-xl font-bold text-pureWhite sm:text-2xl">
                  Direct Contact &amp; Studio Hub
                </h3>

                {/* Mohid Profile Card */}
                <div className="mt-5 flex items-center gap-4 rounded-[16px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-[12px] border border-white/15 bg-[#1d1e1a]">
                    <picture>
                      <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                      <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                      <img
                        src="/images/director-mohid-480.webp"
                        alt="Muhammad Mohid — Creative Technical Director"
                        width={480}
                        height={652}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold leading-snug text-pureWhite">
                      Muhammad Mohid
                    </p>
                    <p className="text-xs leading-snug text-pureWhite/65">
                      Creative Technical Director
                    </p>
                    <p className="text-xs leading-snug text-pureWhite/45">Gujranwala, Pakistan</p>
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-electricLime/30 bg-electricLime/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-electricLime">
                      <span className="h-1.5 w-1.5 rounded-full bg-electricLime" aria-hidden="true" />
                      Replies within 24h
                    </span>
                  </div>
                </div>

                {/* Direct Contact Options */}
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-pureWhite/45">
                  DIRECT CONTACT OPTIONS
                </p>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'contact_hub_card' })}
                  className="btn-shine-sweep group mt-3 flex min-h-[48px] w-full items-center justify-between rounded-[12px] bg-electricLime px-4 py-3 text-sm font-semibold text-ink shadow-limeGlow transition-colors hover:bg-pureWhite"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </a>

                {/* Email Copy Row */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-2">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    onClick={() => trackEvent('cta_email', { location: 'contact_hub_card' })}
                    className="inline-flex min-h-[36px] min-w-0 items-center gap-2.5 text-sm font-medium text-pureWhite/90 transition-colors hover:text-electricLime"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-pureWhite/55" strokeWidth={1.7} aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.email, 'email')}
                    className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-[8px] border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-medium text-pureWhite transition-colors hover:border-electricLime/50 hover:text-electricLime"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-electricLime" strokeWidth={2.4} />
                        <span className="text-electricLime">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 opacity-70" strokeWidth={1.7} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Copy Row */}
                <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[12px] border border-white/10 bg-white/[0.03] px-3.5 py-2">
                  <a
                    href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                    className="inline-flex min-h-[36px] min-w-0 items-center gap-2.5 text-sm font-medium text-pureWhite/90 transition-colors hover:text-electricLime"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-pureWhite/55" strokeWidth={1.7} aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.whatsappDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(SITE_CONFIG.whatsappDisplay, 'phone')}
                    className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-[8px] border border-white/12 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-medium text-pureWhite transition-colors hover:border-electricLime/50 hover:text-electricLime"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-3 w-3 text-electricLime" strokeWidth={2.4} />
                        <span className="text-electricLime">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 opacity-70" strokeWidth={1.7} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Hours */}
                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-pureWhite/55">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-electricLime/80" strokeWidth={1.8} aria-hidden="true" />
                  <span>Available 9:00 AM – 9:00 PM PKT</span>
                </div>
              </motion.div>

              {/* Embedded Minimal Dark Map Card — Gujranwala */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : 0.08,
                  ease: JUNXION_EASE,
                }}
                className="relative aspect-[16/9] overflow-hidden rounded-[22px] border border-white/10 bg-[#171814] shadow-card"
              >
                {/* Minimal Dark Vector Map SVG */}
                <svg
                  viewBox="0 0 480 270"
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                >
                  <rect width="480" height="270" fill="#171814" />
                  {/* Subtle blocks & city grid */}
                  <g stroke="rgba(255,255,255,0.065)" strokeWidth="1" fill="none">
                    <path d="M-20 45 L180 95 L500 18" />
                    <path d="M-10 125 L240 138 L500 88" />
                    <path d="M-10 210 L195 182 L495 225" />
                    <path d="M68 -10 L118 280" />
                    <path d="M168 -10 L215 280" />
                    <path d="M270 -10 L248 280" />
                    <path d="M368 -10 L398 280" />
                  </g>
                  {/* Primary arterial roads */}
                  <g stroke="rgba(255,255,255,0.13)" strokeWidth="2.4" fill="none">
                    <path d="M0 165 Q140 148 240 132 T480 92" />
                    <path d="M205 0 Q222 86 240 132 T290 270" />
                    <path d="M40 270 L175 180 L345 148 L480 188" />
                  </g>
                  {/* Subtle green glow around studio pin */}
                  <defs>
                    <radialGradient id="studio-pin-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#D7F36A" stopOpacity="0.48" />
                      <stop offset="55%" stopColor="#D7F36A" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#D7F36A" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="240" cy="132" r="64" fill="url(#studio-pin-glow)" />
                  <circle
                    cx="240"
                    cy="132"
                    r="28"
                    fill="none"
                    stroke="rgba(215,243,106,0.28)"
                    strokeWidth="1"
                  />
                  <circle cx="240" cy="132" r="12" fill="rgba(215,243,106,0.18)" />
                  <circle cx="240" cy="132" r="5.5" fill="#D7F36A" />
                </svg>

                {/* Pulsing ring overlay */}
                {!reducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 2.2], opacity: [0.55, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                    className="pointer-events-none absolute left-1/2 top-[48.8%] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-electricLime/70"
                  />
                )}

                {/* Bottom label bar */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 border-t border-white/10 bg-ink/85 px-4 py-3 backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-electricLime" strokeWidth={2} aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pureWhite/85 sm:text-[11px]">
                    <span className="font-semibold text-pureWhite">JUNXION STUDIO</span> · Gujranwala,
                    Pakistan
                  </p>
                </div>
              </motion.div>
            </aside>

            {/* RIGHT COLUMN: Quote Request Form (White #FFFFFF architectural card) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reducedMotion ? 0 : 0.55, ease: JUNXION_EASE }}
              className="relative rounded-[24px] border border-borderNeutral bg-pureWhite p-6 shadow-card sm:p-8 lg:col-span-7 lg:p-9"
            >
              {/* Subtle architectural corner ticks matching mockup */}
              <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 font-mono text-[10px] text-ink/30">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 font-mono text-[10px] text-ink/30">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-[10px] text-ink/30">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-[10px] text-ink/30">+</span>

              {submitStatus === 'success' ? (
                <div role="status" className="space-y-5 py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                    <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                      Quote request received.
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/75 sm:text-base">
                      Thanks, {nameVal.trim() || 'there'}. Our team received your brief and will
                      reply within 24 hours with a clear fixed written quote.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink"
                    >
                      Send another request
                    </button>
                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-borderNeutral bg-warmCanvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
                      Quote Request Form
                    </h3>
                  </div>

                  {/* Honeypot */}
                  <input
                    type="text"
                    {...register('botcheck')}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {/* 1. Service Selection Pills */}
                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                      1. What do you need?
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {QUOTE_SERVICES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleService(service)}
                            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-[13px] ${
                              active
                                ? 'border-ink bg-ink text-pureWhite shadow-sm'
                                : 'border-borderNeutral bg-warmCanvas/40 text-ink/80 hover:border-ink/45 hover:text-ink'
                            }`}
                          >
                            {active && (
                              <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2.5} aria-hidden="true" />
                            )}
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-1.5 text-xs font-medium text-ink">
                        {errors.services.message}
                      </p>
                    )}
                  </div>

                  {/* 2. Your Name */}
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
                    >
                      2. Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      {...register('name')}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full min-h-[46px] rounded-[12px] border border-borderNeutral bg-pureWhite px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-ink">{errors.name.message}</p>
                    )}
                  </div>

                  {/* 3. WhatsApp Number with PK Prefix */}
                  <div>
                    <label
                      htmlFor="quote-whatsapp"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
                    >
                      3. WhatsApp Number
                    </label>
                    <div className="mt-2 flex min-h-[46px] items-stretch overflow-hidden rounded-[12px] border border-borderNeutral bg-pureWhite transition-colors focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15">
                      <span className="inline-flex shrink-0 items-center gap-1.5 border-r border-borderNeutral bg-warmCanvas/55 px-3.5 text-sm font-medium text-ink">
                        <span
                          aria-hidden="true"
                          className="inline-block h-3.5 w-5 rounded-[2px] border border-black/15"
                          style={{
                            background:
                              'linear-gradient(to right, #FFFFFF 0% 26%, #01411C 26% 100%)',
                          }}
                        />
                        <span className="font-mono text-xs font-semibold">+92</span>
                      </span>
                      <input
                        id="quote-whatsapp"
                        type="tel"
                        autoComplete="tel-national"
                        placeholder="300 0000000"
                        {...register('whatsapp')}
                        aria-invalid={Boolean(errors.whatsapp)}
                        className="w-full bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
                      />
                    </div>
                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs font-medium text-ink">
                        {errors.whatsapp.message}
                      </p>
                    )}
                  </div>

                  {/* 4. Tell us about your project */}
                  <div>
                    <label
                      htmlFor="quote-details"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
                    >
                      4. Tell us about your project
                    </label>
                    <textarea
                      id="quote-details"
                      rows={3}
                      placeholder="Briefly describe your business and what you want to achieve..."
                      {...register('details')}
                      className="mt-2 w-full rounded-[12px] border border-borderNeutral bg-pureWhite px-4 py-3 text-sm text-ink placeholder:text-ink/40 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
                    />
                  </div>

                  {/* 5. Budget Selector with PKR / USD Toggle */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                        5. Estimated Budget (Optional)
                      </span>
                      <div
                        role="group"
                        aria-label="Select budget currency"
                        className="inline-flex rounded-full border border-borderNeutral bg-warmCanvas p-0.5"
                      >
                        {(['PKR', 'USD'] as const).map((code) => {
                          const active = currency === code;
                          return (
                            <button
                              key={code}
                              type="button"
                              aria-pressed={active}
                              onClick={() => handleCurrencyChange(code)}
                              className={`min-h-[28px] rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                                active ? 'bg-ink text-pureWhite' : 'text-ink/65 hover:text-ink'
                              }`}
                            >
                              {code}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-3 divide-y divide-borderNeutral/80 overflow-hidden rounded-[14px] border border-borderNeutral bg-pureWhite">
                      {budgetOptions.map((option) => {
                        const active = selectedBudget === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setValue('budget', active ? '' : option)}
                            className={`flex min-h-[44px] w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                              active
                                ? 'bg-warmCanvas/75 font-semibold text-ink'
                                : 'text-ink/80 hover:bg-warmCanvas/40'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                active ? 'border-ink bg-ink' : 'border-ink/30 bg-pureWhite'
                              }`}
                            >
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-electricLime" />}
                            </span>
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Error / Unconfigured Alert with One-Click WhatsApp Fallback */}
                  {(submitStatus === 'error' || submitStatus === 'unconfigured') && (
                    <div
                      role="alert"
                      className="space-y-3 rounded-[14px] border border-ink bg-warmCanvas p-4 text-sm text-ink"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <p className="font-medium leading-snug">
                          {submitStatus === 'unconfigured'
                            ? 'Direct form dispatch is currently offline. Tap below to send your completed request straight on WhatsApp.'
                            : 'We could not send your request automatically. Please tap below to send it straight on WhatsApp.'}
                        </p>
                      </div>
                      <a
                        href={prefilledWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-ink bg-electricLime px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-pureWhite transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {/* Full-width Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      className="btn-shine-sweep group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite disabled:opacity-60"
                    >
                      {submitStatus === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending request…</span>
                        </>
                      ) : (
                        <>
                          <span>Get My Written Quote</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-xs text-ink/55">
                      Your details are 100% private. No spam, ever.
                    </p>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. TIMELINE SECTION (Dark Obsidian #141512) */}
      <section className="relative overflow-hidden bg-ink py-16 text-pureWhite sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-electricLime/90">
              — TIMELINE
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-pureWhite">
              From inquiry to fixed quote in 3 simple steps.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TIMELINE_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: JUNXION_EASE,
                }}
                className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-electricLime/40"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electricLime/[0.09] blur-[55px] transition-opacity duration-300 group-hover:bg-electricLime/[0.16]"
                />
                <span className="relative font-mono text-2xl font-bold tracking-tight text-electricLime/90 tabular-nums">
                  {step.num}
                </span>
                <h3 className="relative mt-4 font-display text-xl font-bold text-pureWhite">
                  {step.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-pureWhite/68">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION (Pure White #FFFFFF) */}
      <section className="border-t border-borderNeutral bg-pureWhite py-16 text-ink sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">
              — FREQUENTLY ASKED
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
              Answers before you reach out.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-borderNeutral border-y border-borderNeutral">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-ink"
                  >
                    <span className="font-display text-base font-bold text-ink sm:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink/60 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-ink' : ''
                      }`}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.25, ease: JUNXION_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-5 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
