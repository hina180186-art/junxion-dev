import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import {
  AnimatedAccordion,
  MOTION_EASE,
  MonotonicStepRail,
  TILE_SPRING,
  ZoomFrame,
  useMonotonicStepRail,
  useReducedMotion,
} from '../lib/motion';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  type BudgetCurrency,
  SITE_CONFIG,
  getWhatsappUrl,
} from '../config/site';
import { submitWeb3FormsBrief } from '../lib/submitBrief';
import { trackEvent } from '../lib/analytics';

const CONTACT_SERVICES = [
  'Website Design & Development',
  'E-commerce Stores',
  'Apps & Web Platforms',
  'Automation & WhatsApp Systems',
  'Branding & Logo Systems',
  'Social Media & Print Creatives',
  'Technical & On-Page SEO Foundations',
  'Ad Creatives for Meta & Google',
  'AI Product Visuals',
  'Not sure yet',
] as const;

const TIMELINE_OPTIONS = [
  'ASAP (under 2 weeks)',
  '2–4 weeks',
  '1–2 months',
  'Flexible',
] as const;

const WHATSAPP_TOPICS = [
  { id: 'website', label: 'Website', prefill: 'a Website project' },
  { id: 'ecommerce', label: 'E-commerce', prefill: 'an E-commerce store' },
  { id: 'branding', label: 'Branding', prefill: 'Branding & logo systems' },
  {
    id: 'seo_ads',
    label: 'SEO & Ad Creatives',
    prefill: 'SEO foundations and ad creatives',
  },
  { id: 'automation', label: 'Automation', prefill: 'WhatsApp & workflow automation' },
  { id: 'not_sure', label: 'Not sure yet', prefill: 'a project (scope still open)' },
] as const;

const AFTER_SEND_STEPS = [
  {
    num: '01',
    title: 'Reply within 24 hours',
    description: 'We review your brief and get back to you on email or WhatsApp.',
  },
  {
    num: '02',
    title: 'Confirm the scope',
    description: 'A short call or chat to clarify pages, features, and target timeline.',
  },
  {
    num: '03',
    title: 'Written fixed quote',
    description: 'You receive a clear written scope, timeline, and fixed quote before work starts.',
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

function detectDefaultCurrency(): BudgetCurrency {
  if (typeof window === 'undefined') return 'USD';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Karachi') return 'PKR';
    if (navigator.language && navigator.language.toUpperCase().endsWith('-PK')) return 'PKR';
  } catch {
    // Fallback cleanly to USD
  }
  return 'USD';
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/[^0-9]/g, '');
  const phoneOk = digits.length >= 7 && digits.length <= 16;
  return emailOk || phoneOk;
}

const contactFormSchema = z.object({
  services: z.array(z.string()).min(1, 'Select at least one service.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  contactMethod: z
    .string()
    .trim()
    .refine(isValidEmailOrPhone, 'Enter a valid WhatsApp number or email address.'),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  details: z.string().optional(),
  botcheck: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

function resolveServicesFromQuery(param: string | null): string[] {
  const normalized = (param ?? '').trim().toLowerCase();
  if (normalized === 'build') {
    return ['Website Design & Development', 'Apps & Web Platforms', 'Automation & WhatsApp Systems'];
  }
  if (normalized === 'brand') {
    return ['Branding & Logo Systems', 'Social Media & Print Creatives'];
  }
  if (normalized === 'grow') {
    return [
      'Technical & On-Page SEO Foundations',
      'Ad Creatives for Meta & Google',
      'AI Product Visuals',
    ];
  }
  return [];
}

function buildCompactPreviewLines(values: {
  services: string[];
  name: string;
  contactMethod: string;
  budget: string;
  timeline: string;
  details: string;
  industry?: string | null;
}): string[] {
  const lines: string[] = [];
  if (values.services.length > 0) lines.push(`Services: ${values.services.join(', ')}`);
  if (values.industry) lines.push(`Industry: ${values.industry}`);
  if (values.name.trim()) lines.push(`Name: ${values.name.trim()}`);
  if (values.contactMethod.trim()) lines.push(`Contact: ${values.contactMethod.trim()}`);
  if (values.budget.trim()) lines.push(`Budget: ${values.budget.trim()}`);
  if (values.timeline.trim()) lines.push(`Timeline: ${values.timeline.trim()}`);
  if (values.details.trim()) lines.push(`Details: ${values.details.trim()}`);
  return lines;
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const serviceParam = searchParams.get('service');
  const industryParam = searchParams.get('industry');

  const [step, setStep] = useState<1 | 2>(1);
  const [currency, setCurrency] = useState<BudgetCurrency>(() => detectDefaultCurrency());
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'>('idle');
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const afterSendRef = useRef<HTMLDivElement>(null);
  const afterSendRail = useMonotonicStepRail({
    targetRef: afterSendRef,
    stepCount: AFTER_SEND_STEPS.length,
    thresholds: [0.08, 0.42, 0.74],
    offset: ['start 88%', 'end 75%'],
    reducedMotion,
  });

  const initialServices = useMemo(() => resolveServicesFromQuery(serviceParam), [serviceParam]);

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onSubmit',
    defaultValues: {
      services: initialServices,
      name: '',
      contactMethod: '',
      budget: '',
      timeline: '',
      details: '',
      botcheck: '',
    },
  });

  const selectedServices = watch('services') ?? [];
  const nameVal = watch('name') ?? '';
  const contactMethodVal = watch('contactMethod') ?? '';
  const budgetVal = watch('budget') ?? '';
  const timelineVal = watch('timeline') ?? '';
  const detailsVal = watch('details') ?? '';

  useEffect(() => {
    if (copiedEmail) {
      const t = window.setTimeout(() => setCopiedEmail(false), 2200);
      return () => window.clearTimeout(t);
    }
  }, [copiedEmail]);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const t = window.setTimeout(() => setCooldownSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [cooldownSeconds]);

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const handleCurrencyChange = (nextCurrency: BudgetCurrency) => {
    if (nextCurrency === currency) return;
    setCurrency(nextCurrency);
    setValue('budget', '');
  };

  const toggleService = (option: string) => {
    const exists = selectedServices.includes(option);
    const next = exists
      ? selectedServices.filter((s) => s !== option)
      : [...selectedServices, option];
    setValue('services', next, { shouldValidate: step === 1 && Boolean(errors.services) });
  };

  const previewLines = buildCompactPreviewLines({
    services: selectedServices,
    name: nameVal,
    contactMethod: contactMethodVal,
    budget: budgetVal,
    timeline: timelineVal,
    details: detailsVal,
    industry: industryParam,
  });

  const directWhatsappHref = getWhatsappUrl('Hi JUNXION, we would like to discuss a project.');
  const prefilledBriefWhatsappHref = getWhatsappUrl(
    previewLines.length > 0
      ? `Hi JUNXION, here is a project brief:\n${previewLines.join('\n')}`
      : 'Hi JUNXION, we would like to discuss a project.'
  );

  const routingSlot =
    selectedServices.length === 0
      ? 0
      : Math.min(3, Math.max(0, (selectedServices.length - 1) % 4));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleContinueStep = async () => {
    const ok = await trigger(['services', 'name', 'contactMethod']);
    if (ok) {
      setStep(2);
    }
  };

  const dispatchBrief = async (values: ContactFormValues, skipOptional: boolean) => {
    if (cooldownSeconds > 0) return;
    setSubmitStatus('submitting');

    const contactStr = values.contactMethod.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactStr);

    const payloadLines = buildCompactPreviewLines({
      services: values.services,
      name: values.name,
      contactMethod: contactStr,
      budget: skipOptional ? '' : values.budget ?? '',
      timeline: skipOptional ? '' : values.timeline ?? '',
      details: skipOptional ? '' : values.details ?? '',
      industry: industryParam,
    });

    const result = await submitWeb3FormsBrief({
      subject: `New JUNXION enquiry from ${values.name.trim()}`,
      name: values.name.trim(),
      email: isEmail ? contactStr : undefined,
      whatsapp: isEmail ? undefined : contactStr,
      services: values.services.join(', '),
      budget: skipOptional ? 'Skipped (Step 1)' : values.budget || 'Not specified',
      timeline: skipOptional ? 'Skipped (Step 1)' : values.timeline || 'Not specified',
      message: payloadLines.join('\n') || 'Project brief submission',
      botcheck: values.botcheck,
    });

    if (result.status === 'success' || result.status === 'honeypot') {
      setSubmitStatus('success');
      setCooldownSeconds(10);
      trackEvent('brief_submit', {
        step_mode: skipOptional ? 'step1_quick' : 'full_brief',
        currency,
      });
    } else if (result.status === 'unconfigured') {
      setSubmitStatus('unconfigured');
    } else {
      setSubmitStatus('error');
    }
  };

  const handleSendAnother = () => {
    reset({
      services: [],
      name: '',
      contactMethod: '',
      budget: '',
      timeline: '',
      details: '',
      botcheck: '',
    });
    setStep(1);
    setSubmitStatus('idle');
    setCooldownSeconds(0);
    setPreviewOpen(false);
  };

  const step1ErrorCount = [errors.services, errors.name, errors.contactMethod].filter(
    Boolean
  ).length;

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Contact | Request a Written Quote — JUNXION Studio"
        description="Start a project with JUNXION Studio. Send a quick 2-step brief or message us on WhatsApp for a reply and written fixed quote within 24 hours."
        jsonLd={CONTACT_BREADCRUMB_SCHEMA}
      />

      {/* 1. COMPACT HIGH-TRUST HERO (Above the fold keeps form visible at 1440x900) */}
      <section className="relative bg-architectural-grid py-12 md:py-16 border-b border-borderNeutral">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70 font-medium">
                — Contact
              </p>

              <h1 className="font-display-hero mt-3 text-ink">
                Tell us what you&apos;re{' '}
                <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                  building.
                </span>
              </h1>

              <p className="font-body-fluid mt-4 text-ink/75 max-w-2xl">
                You&apos;ll hear back promptly from a clear point of contact with honest next steps,
                even if that means recommending another path.
              </p>

              {/* Mobile primary WhatsApp CTA directly below H1, above form */}
              {directWhatsappHref && (
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'contact_hero_mobile' })}
                  className="mt-5 lg:hidden w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-pureWhite"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Desktop Reassurance Rail */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-2.5 border-l border-borderNeutral pl-6 pb-1">
              {[
                'Reply within 24 hours',
                'Written fixed quote before kickoff',
                'Direct WhatsApp & email access',
              ].map((line) => (
                <div key={line} className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                    <Check className="h-3 w-3" strokeWidth={2.3} aria-hidden="true" />
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPLIT CONVERSION WORKSPACE (Form FIRST on < lg, Right on >= lg) */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* DARK DIRECT-LINE SIDEBAR + TRUST CARD (Second on mobile, Left on desktop) */}
          <aside className="order-2 lg:order-1 lg:col-span-5 space-y-6">
            <div className="rounded-[24px] md:rounded-[28px] bg-ink border border-ink text-pureWhite p-6 sm:p-8 space-y-6 shadow-floating">
              <div>
                <p className="font-mono text-xs uppercase tracking-technical text-electricLime">
                  — Direct line
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-pureWhite mt-2.5">
                  Prefer to talk now?
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-warmCanvas/80 leading-relaxed">
                  Message us on WhatsApp. Describe your project in one sentence and we will reply
                  with next steps.
                </p>

                {directWhatsappHref && (
                  <a
                    href={directWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('cta_whatsapp', { location: 'contact_sidebar' })}
                    className="mt-5 w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </a>
                )}

                <div className="mt-5">
                  <p className="font-mono text-xs uppercase tracking-technical text-warmCanvas/70 mb-2.5">
                    Quick-start by topic
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {WHATSAPP_TOPICS.map((topic) => {
                      const topicHref = getWhatsappUrl(
                        `Hi JUNXION, we would like to discuss ${topic.prefill}.`
                      );
                      if (!topicHref) return null;
                      return (
                        <a
                          key={topic.id}
                          href={topicHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('cta_whatsapp', {
                              location: 'contact_whatsapp_chip',
                              topic: topic.id,
                            })
                          }
                          className="inline-flex min-h-[44px] items-center rounded-full border border-warmCanvas/20 bg-softGraphite px-3.5 py-2 text-xs font-medium text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                        >
                          {topic.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-warmCanvas/15">
                <p className="font-mono text-xs uppercase tracking-technical text-warmCanvas/70 mb-2.5">
                  Email directly
                </p>
                <div className="flex items-center justify-between gap-2 rounded-[14px] border border-warmCanvas/15 bg-softGraphite px-3.5 py-1.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    onClick={() => trackEvent('cta_email', { location: 'contact_sidebar' })}
                    className="inline-flex min-h-[44px] items-center gap-2 truncate text-sm font-medium text-pureWhite hover:text-electricLime transition-colors"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-electricLime" strokeWidth={1.7} aria-hidden="true" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[10px] border border-warmCanvas/15 bg-ink px-3 py-1.5 font-mono text-xs text-pureWhite hover:bg-warmCanvas/10 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2.2} />
                        <span className="text-electricLime">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Desktop-only upgraded message-routing HairlineFigure */}
              <div className="hidden lg:block pt-3 border-t border-warmCanvas/15">
                <HairlineFigure
                  kind="routing"
                  compact
                  borderless
                  externalActive={routingSlot}
                  ariaLabel="Message routing circuit schematic"
                />
              </div>
            </div>
          </aside>

          {/* 2-STEP GUIDED BRIEF FORM + BALANCED TRUST CARD (First on < lg mobile, Right on >= lg desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 space-y-6">
            <div className="rounded-[24px] md:rounded-[28px] border border-borderNeutral bg-pureWhite p-6 sm:p-8 lg:p-9 shadow-card">
              {/* Progress Indicator */}
              {submitStatus !== 'success' && (
                <div className="mb-7">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-technical mb-2.5">
                    <span className="text-ink font-semibold tabular-nums">
                      Step {step} of 2 — {step === 1 ? 'Essentials' : 'Project context'}
                    </span>
                    <span className="text-ink/70">
                      {step === 1 ? 'Required' : 'All optional'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-warmCanvas overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: step === 1 ? '50%' : '100%' }}
                      transition={{ duration: reducedMotion ? 0 : 0.35, ease: MOTION_EASE }}
                      className="h-full rounded-full bg-ink"
                    />
                  </div>
                </div>
              )}

              {submitStatus === 'success' ? (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.35, ease: MOTION_EASE }}
                  role="status"
                  className="py-6 space-y-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                    <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                      Brief received.
                    </h2>
                    <p className="mt-2 text-base text-ink/75 leading-relaxed max-w-[54ch]">
                      Thanks, we received your brief. Expect a clear reply within 24 hours on
                      WhatsApp or email.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleSendAnother}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-ink bg-ink px-6 py-3 text-sm font-semibold text-pureWhite hover:bg-electricLime hover:text-ink transition-colors"
                    >
                      Send another brief
                    </button>
                    {directWhatsappHref && (
                      <a
                        href={directWhatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-borderNeutral bg-warmCanvas px-6 py-3 text-sm font-semibold text-ink hover:border-ink transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                        <span>Open WhatsApp</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit((vals) => dispatchBrief(vals, false))}
                >
                  {/* Hidden honeypot */}
                  <input
                    type="text"
                    {...register('botcheck')}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        key="step-1"
                        initial={reducedMotion ? false : { opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
                        transition={{ duration: reducedMotion ? 0 : 0.25, ease: MOTION_EASE }}
                        className="space-y-6"
                      >
                        {step1ErrorCount > 0 && (
                          <div
                            role="alert"
                            className="rounded-[14px] border border-ink bg-warmCanvas px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-ink"
                          >
                            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>
                              Please complete {step1ErrorCount}{' '}
                              {step1ErrorCount === 1 ? 'required field' : 'required fields'}.
                            </span>
                          </div>
                        )}

                        {/* 1. SERVICES (Zero mobile orphan *) */}
                        <div>
                          <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                            <label className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
                              1. Service <span aria-hidden="true">*</span>
                            </label>
                            <span className="font-mono text-xs text-ink/70 tabular-nums">
                              {selectedServices.length} selected
                            </span>
                          </div>
                          <p className="text-xs text-ink/70 mt-1 mb-3">
                            Select one or more options.
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {CONTACT_SERVICES.map((opt) => {
                              const active = selectedServices.includes(opt);
                              return (
                                <motion.button
                                  key={opt}
                                  type="button"
                                  aria-pressed={active}
                                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                                  transition={TILE_SPRING}
                                  onClick={() => toggleService(opt)}
                                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
                                    active
                                      ? 'border-ink bg-ink text-pureWhite'
                                      : 'border-borderNeutral bg-warmCanvas/60 text-ink hover:border-ink/50'
                                  }`}
                                >
                                  {active && (
                                    <Check className="h-3.5 w-3.5 text-electricLime" strokeWidth={2.5} aria-hidden="true" />
                                  )}
                                  <span>{opt}</span>
                                </motion.button>
                              );
                            })}
                          </div>
                          {errors.services && (
                            <p className="mt-2 text-xs font-medium text-ink">
                              {errors.services.message}
                            </p>
                          )}
                        </div>

                        {/* 2. NAME */}
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block font-mono text-xs uppercase tracking-technical text-ink font-semibold mb-2"
                          >
                            2. Name <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            {...register('name')}
                            aria-invalid={Boolean(errors.name)}
                            className="w-full min-h-[48px] rounded-[14px] border border-borderNeutral bg-pureWhite px-4 py-3 text-base text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs font-medium text-ink">
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        {/* 3. WHATSAPP OR EMAIL */}
                        <div>
                          <label
                            htmlFor="contact-method"
                            className="block font-mono text-xs uppercase tracking-technical text-ink font-semibold mb-2"
                          >
                            3. WhatsApp number or Email <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="contact-method"
                            type="text"
                            placeholder="+92 300 0000000 or name@company.com"
                            {...register('contactMethod')}
                            aria-invalid={Boolean(errors.contactMethod)}
                            className="w-full min-h-[48px] rounded-[14px] border border-borderNeutral bg-pureWhite px-4 py-3 text-base text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
                          />
                          {errors.contactMethod && (
                            <p className="mt-1.5 text-xs font-medium text-ink">
                              {errors.contactMethod.message}
                            </p>
                          )}
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={handleContinueStep}
                            className="btn-shine-sweep group w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink bg-electricLime px-8 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                          >
                            <span>Continue</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                              strokeWidth={1.85}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="step-2"
                        initial={reducedMotion ? false : { opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
                        transition={{ duration: reducedMotion ? 0 : 0.25, ease: MOTION_EASE }}
                        className="space-y-6"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h2 className="font-display text-2xl font-bold text-ink">
                              A few details
                            </h2>
                            <p className="text-sm text-ink/70 mt-0.5">
                              Everything here is optional — add what helps us prepare your quote.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-full border border-borderNeutral bg-warmCanvas px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-ink transition-colors"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Back</span>
                          </button>
                        </div>

                        {/* BUDGET RANGE WITH PKR / USD AUTO-DEFAULT TOGGLE */}
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs uppercase tracking-technical text-ink font-semibold">
                              Estimated budget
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
                                    className={`relative px-3 py-1 min-h-[32px] rounded-full font-mono text-xs font-semibold transition-colors ${
                                      active ? 'bg-ink text-pureWhite' : 'text-ink/70 hover:text-ink'
                                    }`}
                                  >
                                    {code}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {budgetOptions.map((opt) => {
                              const active = budgetVal === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setValue('budget', active ? '' : opt)}
                                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                    active
                                      ? 'border-ink bg-ink text-pureWhite'
                                      : 'border-borderNeutral bg-warmCanvas/60 text-ink hover:border-ink/50'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* TIMELINE */}
                        <div>
                          <span className="block font-mono text-xs uppercase tracking-technical text-ink font-semibold mb-3">
                            Target timeline
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {TIMELINE_OPTIONS.map((opt) => {
                              const active = timelineVal === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setValue('timeline', active ? '' : opt)}
                                  className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                                    active
                                      ? 'border-ink bg-ink text-pureWhite'
                                      : 'border-borderNeutral bg-warmCanvas/60 text-ink hover:border-ink/50'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* PROJECT DETAILS */}
                        <div>
                          <label
                            htmlFor="contact-details"
                            className="block font-mono text-xs uppercase tracking-technical text-ink font-semibold mb-2"
                          >
                            Project details
                          </label>
                          <textarea
                            id="contact-details"
                            rows={4}
                            placeholder="Share business goals, pages needed, or links to sites you admire."
                            {...register('details')}
                            className="w-full rounded-[14px] border border-borderNeutral bg-pureWhite px-4 py-3 text-base text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/20"
                          />
                        </div>

                        {/* COLLAPSIBLE "PREVIEW MESSAGE" (Only real filled fields, ZERO raw brackets) */}
                        <div className="rounded-[16px] border border-borderNeutral bg-warmCanvas/45 px-4">
                          <AnimatedAccordion
                            id="contact-message-preview"
                            title="Preview message"
                            isOpen={previewOpen}
                            onToggle={() => setPreviewOpen((v) => !v)}
                          >
                            <div className="space-y-1.5 text-sm text-ink/85 font-mono leading-relaxed">
                              {previewLines.length > 0 ? (
                                previewLines.map((line) => <p key={line}>{line}</p>)
                              ) : (
                                <p className="text-ink/70">
                                  No fields filled yet. Completed answers appear here automatically.
                                </p>
                              )}
                            </div>
                          </AnimatedAccordion>
                        </div>

                        {/* ERROR / FALLBACK STATES */}
                        {(submitStatus === 'error' || submitStatus === 'unconfigured') && (
                          <div
                            role="alert"
                            className="rounded-[16px] border border-ink bg-warmCanvas p-4 space-y-3 text-sm text-ink"
                          >
                            <p className="font-medium">
                              {submitStatus === 'unconfigured'
                                ? 'Direct email dispatch is not active right now. Please send this brief on WhatsApp or email instead.'
                                : 'Could not send automatically. Please message us on WhatsApp or email instead.'}
                            </p>
                            <div className="flex flex-wrap gap-2.5">
                              {prefilledBriefWhatsappHref && (
                                <a
                                  href={prefilledBriefWhatsappHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink bg-electricLime px-4 py-2 text-xs font-semibold text-ink"
                                >
                                  <span>Send on WhatsApp</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                              <a
                                href={`mailto:${SITE_CONFIG.email}`}
                                className="inline-flex min-h-[44px] items-center rounded-full border border-borderNeutral bg-pureWhite px-4 py-2 text-xs font-semibold text-ink"
                              >
                                Email {SITE_CONFIG.email}
                              </a>
                            </div>
                          </div>
                        )}

                        {/* CLEAR BUTTON HIERARCHY: 1 Primary + 1 Secondary + 1 Text Link */}
                        <div className="space-y-3 pt-2">
                          <div className="flex flex-col sm:flex-row gap-3">
                            <button
                              type="submit"
                              disabled={submitStatus === 'submitting' || cooldownSeconds > 0}
                              className="btn-shine-sweep group flex-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-ink bg-ink px-7 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-electricLime hover:text-ink disabled:opacity-60"
                            >
                              {submitStatus === 'submitting' ? (
                                <>
                                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                  <span>Sending brief…</span>
                                </>
                              ) : (
                                <>
                                  <span>Send brief</span>
                                  <ArrowRight
                                    className="h-4 w-4 transition-transform group-hover:translate-x-[3px]"
                                    strokeWidth={1.85}
                                    aria-hidden="true"
                                  />
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              disabled={submitStatus === 'submitting' || cooldownSeconds > 0}
                              onClick={handleSubmit((vals) => dispatchBrief(vals, true))}
                              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-borderNeutral bg-pureWhite px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:opacity-60"
                            >
                              Skip details and send
                            </button>
                          </div>

                          {prefilledBriefWhatsappHref && (
                            <p className="text-center sm:text-left">
                              <a
                                href={prefilledBriefWhatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() =>
                                  trackEvent('cta_whatsapp', { location: 'contact_step2_link' })
                                }
                                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
                              >
                                <span>Or send it on WhatsApp</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <p className="mt-6 pt-4 border-t border-borderNeutral font-mono text-xs text-ink/70">
                    Your details stay private. No newsletters.{' '}
                    <Link
                      to="/privacy"
                      className="text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>

            {/* "Who you'll hear from" Trust Card — balanced underneath the form on desktop */}
            <div className="rounded-[24px] md:rounded-[28px] border border-borderNeutral bg-pureWhite p-6 shadow-card">
              <p className="font-mono text-xs uppercase tracking-technical text-ink/70 mb-4">
                — Who you&apos;ll hear from
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <ZoomFrame className="w-16 shrink-0 rounded-[14px] border border-ink bg-ink">
                    <picture>
                      <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                      <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                      <img
                        src="/images/director-mohid-480.webp"
                        alt="Mr. Mohid, Creative and Technical Director"
                        width={480}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </picture>
                  </ZoomFrame>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-ink leading-snug">
                      {SITE_CONFIG.directorName}
                    </p>
                    <p className="text-xs text-ink/75 mt-0.5 leading-snug">
                      Creative &amp; Technical Director
                    </p>
                    <p className="mt-1.5 text-sm text-ink/80 leading-relaxed">
                      Every enquiry gets a reply within 24 hours on WhatsApp or email.
                    </p>
                  </div>
                </div>
                <div className="sm:border-l sm:border-borderNeutral sm:pl-5 text-xs text-ink/75 space-y-1 shrink-0">
                  <p className="font-semibold text-ink">Gujranwala, Pakistan</p>
                  <p>Serving clients worldwide</p>
                  <p>Private · No newsletters</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONNECTED "AFTER YOU SEND" SEQUENCE (MonotonicStepRail) */}
      <section className="rounded-t-[28px] md:rounded-t-[32px] bg-pureWhite border-t border-borderNeutral py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 md:mb-12">
            <p className="font-mono text-xs uppercase tracking-technical text-ink/70">
              — After you send
            </p>
            <h2 className="font-section-h2 mt-3 text-ink">
              What happens after you send your brief.
            </h2>
          </div>

          <div ref={afterSendRef}>
            <MonotonicStepRail
              steps={AFTER_SEND_STEPS}
              activeIndex={afterSendRail.activeIndex}
              progress={afterSendRail.progress}
              orientation="horizontal"
              tone="light"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
