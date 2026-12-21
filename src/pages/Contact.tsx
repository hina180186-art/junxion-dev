import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FieldErrors, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';
import { HairlineFigure } from '../components/ui/HairlineFigure';
import { submitWeb3FormsBrief } from '../lib/submitBrief';
import { trackEvent } from '../lib/analytics';

const SERVICE_OPTIONS = [
  'Website',
  'App / Web Platform',
  'Automation & WhatsApp',
  'Branding & Logo',
  'Social Media & Print Creatives',
  'Ad Creative',
  'AI Product Visuals',
  'Not sure yet',
] as const;

const BUDGET_OPTIONS = [
  'Under $1,500',
  '$1,500–$3,000',
  '$3,000–$7,500',
  '$7,500–$15,000',
  '$15,000+',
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
  { id: 'ecommerce', label: 'E-commerce store', prefill: 'an E-commerce store' },
  { id: 'branding', label: 'Branding', prefill: 'Branding & visual identity' },
  { id: 'ads_seo', label: 'Ads and SEO', prefill: 'Ads creative and SEO' },
  { id: 'automation', label: 'Automation', prefill: 'WhatsApp & workflow automation' },
  { id: 'not_sure', label: 'Not sure yet', prefill: 'a project (not sure on scope yet)' },
] as const;

const POST_BRIEF_STEPS = [
  {
    num: '01',
    title: 'Reply within 24 hours',
    desc: 'We review what you shared and reply within 24 hours on email or WhatsApp.',
  },
  {
    num: '02',
    title: 'Confirm the scope',
    desc: 'A short chat or call to clarify your pages, features, and target timeline.',
  },
  {
    num: '03',
    title: 'Written fixed quote',
    desc: 'You receive a clear written scope, timeline, and fixed quote before work starts.',
  },
] as const;

const contactSchema = z.object({
  services: z.array(z.string()).min(1, 'Select at least one service option.'),
  budget: z.string().min(1, 'Select an estimated budget range.'),
  timeline: z.string().min(1, 'Select a target timeline.'),
  details: z
    .string()
    .trim()
    .min(20, 'Please describe your business and goals in at least 20 characters.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  whatsapp: z.string().optional(),
  botcheck: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const FIELD_ORDER: Array<keyof ContactFormValues> = [
  'services',
  'budget',
  'timeline',
  'details',
  'name',
  'email',
];

const FIELD_ANCHOR_MAP: Record<string, { containerId: string; focusSelector?: string }> = {
  services: { containerId: 'field-services', focusSelector: 'button' },
  budget: { containerId: 'field-budget', focusSelector: '[role="radio"]' },
  timeline: { containerId: 'field-timeline', focusSelector: '[role="radio"]' },
  details: { containerId: 'field-details', focusSelector: 'textarea' },
  name: { containerId: 'field-name', focusSelector: 'input' },
  email: { containerId: 'field-email', focusSelector: 'input' },
};

function resolveServicesFromQuery(param: string | null): string[] {
  const normalized = (param ?? '').trim().toLowerCase();
  if (normalized === 'build') {
    return ['Website', 'App / Web Platform', 'Automation & WhatsApp'];
  }
  if (normalized === 'brand') {
    return ['Branding & Logo', 'Social Media & Print Creatives'];
  }
  if (normalized === 'grow') {
    return ['Ad Creative', 'AI Product Visuals'];
  }
  return [];
}

function truncateDetails(text: string, maxLen = 600): string {
  const trimmed = text.trim();
  if (!trimmed) return '[Project goals & context]';
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen).trimEnd()}...`;
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'whatsapp' | 'error'
  >('idle');
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, submitCount },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    shouldFocusError: false,
    defaultValues: {
      services: resolveServicesFromQuery(serviceParam),
      budget: '',
      timeline: '',
      details: '',
      name: '',
      email: '',
      whatsapp: '',
      botcheck: '',
    },
  });

  useEffect(() => {
    const prefilled = resolveServicesFromQuery(serviceParam);
    if (prefilled.length > 0) {
      setValue('services', prefilled, { shouldValidate: false });
    }
  }, [serviceParam, setValue]);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const selectedServices = watch('services');
  const selectedBudget = watch('budget');
  const selectedTimeline = watch('timeline');
  const watchedDetails = watch('details');
  const watchedName = watch('name');
  const watchedEmail = watch('email');
  const watchedWhatsapp = watch('whatsapp');

  const toggleService = (service: string) => {
    if (service === 'Not sure yet') {
      const alreadyOnlyNotSure =
        selectedServices.length === 1 && selectedServices[0] === 'Not sure yet';
      setValue('services', alreadyOnlyNotSure ? [] : ['Not sure yet'], { shouldValidate: true });
      return;
    }

    const withoutNotSure = selectedServices.filter((s) => s !== 'Not sure yet');
    const exists = withoutNotSure.includes(service);
    const updated = exists
      ? withoutNotSure.filter((s) => s !== service)
      : [...withoutNotSure, service];

    setValue('services', updated, { shouldValidate: true });
  };

  const handleCopyEmail = async () => {
    if (!SITE_CONFIG.email.trim()) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email.trim());
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const liveBriefText = [
    `Hi Mohid, I'm interested in a project with JUNXION.`,
    `Name: ${watchedName.trim() || '[Your Name]'}`,
    `Email: ${watchedEmail.trim() || '[Your Email]'}`,
    `WhatsApp: ${watchedWhatsapp?.trim() || 'Not provided'}`,
    `Services: ${selectedServices.length > 0 ? selectedServices.join(', ') : '[Select services]'}`,
    `Budget: ${selectedBudget || '[Select budget range]'}`,
    `Timeline: ${selectedTimeline || '[Select timeline]'}`,
    `Details: ${truncateDetails(watchedDetails, 600)}`,
  ].join('\n');

  const directWhatsappHref = getWhatsappUrl(
    `Hi Mohid, I'm interested in a project with JUNXION. Here's what I need: `
  );
  const briefWhatsappHref = getWhatsappUrl(liveBriefText);
  const mailtoHref = SITE_CONFIG.email.trim()
    ? `mailto:${SITE_CONFIG.email.trim()}?subject=${encodeURIComponent(
        `JUNXION Project Brief from ${watchedName.trim() || 'Prospective Client'}`
      )}&body=${encodeURIComponent(liveBriefText)}`
    : null;

  const onSubmit = async (data: ContactFormValues) => {
    if (cooldownSeconds > 0) return;

    setSubmitStatus('submitting');

    const result = await submitWeb3FormsBrief({
      subject: `New JUNXION enquiry from ${data.name.trim()}`,
      name: data.name,
      email: data.email,
      whatsapp: data.whatsapp,
      services: data.services.join(', '),
      budget: data.budget,
      timeline: data.timeline,
      message: data.details,
      botcheck: data.botcheck,
    });

    if (result.status === 'honeypot') {
      setSubmitStatus('idle');
      return;
    }

    if (result.status === 'success') {
      setSubmitStatus('success');
      setCooldownSeconds(10);
      trackEvent('brief_submit', {
        form: 'contact_full_brief',
        channel: 'web3forms',
        service_count: data.services.length,
      });
      return;
    }

    if (result.status === 'unconfigured') {
      setSubmitStatus('whatsapp');
      trackEvent('brief_submit', {
        form: 'contact_full_brief',
        channel: 'whatsapp',
        service_count: data.services.length,
      });
      if (briefWhatsappHref) {
        window.open(briefWhatsappHref, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    setSubmitStatus('error');
  };

  const errorCount = FIELD_ORDER.filter((key) => Boolean(errors[key])).length;

  const onInvalid = (fieldErrors: FieldErrors<ContactFormValues>) => {
    const firstKey = FIELD_ORDER.find((key) => Boolean(fieldErrors[key]));
    if (!firstKey) return;
    const targetInfo = FIELD_ANCHOR_MAP[firstKey];
    if (!targetInfo) return;

    const container = document.getElementById(targetInfo.containerId);
    if (!container) return;

    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const focusEl = targetInfo.focusSelector
      ? container.querySelector<HTMLElement>(targetInfo.focusSelector)
      : container;
    focusEl?.focus({ preventScroll: true });
  };

  const routingActiveSlot =
    selectedServices.length > 0 ? Math.min(3, selectedServices.length - 1) : 0;

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Contact — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      {/* HERO (Warm Canvas Architectural Grid) */}
      <section className="relative bg-architectural-grid pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <FadeUp immediate>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                  CONTACT
                </span>
              </div>
            </FadeUp>

            <SplitHeadline as="h1" immediate className="font-display-hero text-ink mb-4">
              Tell me what you&apos;re{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                building.
              </span>
            </SplitHeadline>

            <FadeUp immediate delay={0.1}>
              <p className="font-body-fluid text-softGraphite max-w-2xl">
                Answer four quick questions. You&apos;ll hear back promptly from a clear point of
                contact with honest next steps, even if that means recommending another path.
              </p>

              {directWhatsappHref && (
                <p className="mt-4">
                  <a
                    href={directWhatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('cta_whatsapp', { location: 'contact_hero' })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-softGraphite underline decoration-ink underline-offset-4 transition-colors py-1"
                  >
                    <span>Prefer WhatsApp? Message me →</span>
                  </a>
                </p>
              )}
            </FadeUp>
          </div>
        </div>
      </section>

      {/* RESPONSIVE SPLIT LAYOUT (Form FIRST on < 768px mobile, Right on >= 768px desktop) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* DIRECT CONTACT DARK CARD: Second on Mobile, Left on Desktop */}
          <aside className="order-2 md:order-1 md:col-span-5">
            <div className="rounded-card-lg bg-ink border border-ink text-pureWhite p-7 sm:p-8 space-y-6 shadow-floating">
              <div>
                <span className="font-mono text-xs uppercase tracking-technical text-electricLime block mb-3">
                  DIRECT LINE
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-pureWhite mb-3">
                  Prefer to talk now?
                </h2>
                <p className="text-sm sm:text-base text-pureWhite/75 leading-relaxed mb-6">
                  Message me on WhatsApp. Tell me what you need in one sentence and I&apos;ll reply
                  with next steps.
                </p>

                {directWhatsappHref && (
                  <>
                    <a
                      href={directWhatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => trackEvent('cta_whatsapp', { location: 'contact_sidebar' })}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-electricLime hover:bg-pureWhite text-ink text-base font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Message on WhatsApp ↗</span>
                    </a>

                    <div className="mt-5">
                      <p className="font-mono text-xs uppercase tracking-technical text-mutedStone mb-2.5">
                        Quick-start by topic
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {WHATSAPP_TOPICS.map((topic) => {
                          const topicHref = getWhatsappUrl(
                            `Hi Mohid, I'd like to discuss ${topic.prefill} with JUNXION.`,
                          );
                          if (!topicHref) return null;
                          return (
                            <a
                              key={topic.id}
                              href={topicHref}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() =>
                                trackEvent('cta_whatsapp', {
                                  location: 'contact_whatsapp_chip',
                                  topic: topic.id,
                                })
                              }
                              className="inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-full border border-pureWhite/20 bg-softGraphite text-pureWhite hover:border-electricLime hover:text-electricLime text-xs font-medium transition-colors"
                            >
                              {topic.label}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {SITE_CONFIG.email.trim() && (
                <div className="pt-5 border-t border-pureWhite/15">
                  <span className="font-mono text-xs uppercase tracking-technical text-mutedStone block mb-2.5">
                    EMAIL DIRECTLY
                  </span>
                  <div className="rounded-control bg-softGraphite border border-pureWhite/15 px-4 py-1.5 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email.trim()}`}
                      onClick={() => trackEvent('cta_email', { location: 'contact_sidebar' })}
                      className="inline-flex items-center gap-2 min-h-[44px] py-2 text-sm font-medium text-pureWhite hover:text-electricLime transition-colors truncate"
                    >
                      <Mail className="w-4 h-4 text-electricLime shrink-0" strokeWidth={1.6} aria-hidden="true" />
                      <span className="truncate">{SITE_CONFIG.email.trim()}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-lg bg-ink hover:bg-pureWhite/15 border border-pureWhite/15 font-mono text-xs text-pureWhite shrink-0 transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-electricLime" strokeWidth={1.8} />
                          <span className="text-electricLime">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.6} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Desktop-only isometric brief routing dock (keeps mobile compact & form-first) */}
              <div className="hidden lg:block pt-3 border-t border-pureWhite/15">
                <HairlineFigure
                  kind="routing"
                  compact
                  externalActive={routingActiveSlot}
                  restLabel={
                    selectedServices.length > 0
                      ? `${selectedServices.length} selected`
                      : 'ready'
                  }
                  ariaLabel="Brief scope intake dock"
                />
              </div>

              <p className="pt-4 border-t border-pureWhite/15 font-mono text-xs text-mutedStone leading-relaxed">
                Based in Pakistan. Working with clients across time zones.
              </p>
            </div>
          </aside>

          {/* SMART BRIEF FORM: First on Mobile, Right on Desktop */}
          <div className="order-1 md:order-2 md:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit(onSubmit, onInvalid)}
              className="rounded-card-lg bg-pureWhite border border-borderNeutral p-6 sm:p-9 space-y-7 shadow-card"
            >
              <div aria-live="polite">
                {submitCount > 0 && errorCount > 0 && (
                  <div
                    role="alert"
                    className="rounded-control bg-warmCanvas border border-ink px-4 py-3 flex items-center gap-2 text-sm font-semibold text-ink"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 text-ink" aria-hidden="true" />
                    <span>
                      Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'}.
                    </span>
                  </div>
                )}
              </div>

              {/* Hidden honeypot */}
              <input
                type="text"
                {...register('botcheck')}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {/* 1. SERVICE (MULTI-SELECT, REQUIRED) */}
              <div id="field-services" className="scroll-mt-36">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <span className="font-mono text-xs uppercase tracking-technical text-ink font-medium">
                    1. Service (Select one or more) *
                  </span>
                  <span className="font-mono text-xs text-softGraphite tabular-nums">
                    {selectedServices.length} selected
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Service selection"
                  aria-invalid={Boolean(errors.services)}
                  className="flex flex-wrap gap-2"
                >
                  {SERVICE_OPTIONS.map((service) => {
                    const active = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleService(service)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                          active
                            ? 'bg-ink border-ink text-pureWhite'
                            : 'bg-warmCanvas border-borderNeutral text-ink hover:border-ink'
                        }`}
                      >
                        {active && (
                          <span
                            className="h-2 w-2 rounded-full bg-electricLime shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{service}</span>
                      </button>
                    );
                  })}
                </div>

                {errors.services && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.services.message}</span>
                  </p>
                )}
              </div>

              {/* 2. BUDGET RANGE (SINGLE-SELECT, REQUIRED) */}
              <div id="field-budget" className="scroll-mt-28">
                <span className="font-mono text-xs uppercase tracking-technical text-ink font-medium block mb-3">
                  2. Budget Range *
                </span>

                <div
                  role="radiogroup"
                  aria-label="Budget range"
                  aria-invalid={Boolean(errors.budget)}
                  className="flex flex-wrap gap-2"
                >
                  {BUDGET_OPTIONS.map((budget) => {
                    const active = selectedBudget === budget;
                    return (
                      <button
                        key={budget}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setValue('budget', budget, { shouldValidate: true })}
                        className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium border transition-colors tabular-nums ${
                          active
                            ? 'bg-ink border-ink text-pureWhite'
                            : 'bg-warmCanvas border-borderNeutral text-ink hover:border-ink'
                        }`}
                      >
                        {budget}
                      </button>
                    );
                  })}
                </div>

                {selectedBudget === 'Under $1,500' && (
                  <p className="mt-3 rounded-control bg-warmCanvas border border-borderNeutral px-4 py-3 text-xs sm:text-sm text-ink leading-relaxed">
                    Projects usually start above this range. Tell me what&apos;s essential and
                    I&apos;ll tell you honestly what&apos;s possible.
                  </p>
                )}

                {errors.budget && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.budget.message}</span>
                  </p>
                )}
              </div>

              {/* 3. TIMELINE (SINGLE-SELECT, REQUIRED) */}
              <div id="field-timeline" className="scroll-mt-28">
                <span className="font-mono text-xs uppercase tracking-technical text-ink font-medium block mb-3">
                  3. Timeline *
                </span>

                <div
                  role="radiogroup"
                  aria-label="Timeline"
                  aria-invalid={Boolean(errors.timeline)}
                  className="flex flex-wrap gap-2"
                >
                  {TIMELINE_OPTIONS.map((option) => {
                    const active = selectedTimeline === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setValue('timeline', option, { shouldValidate: true })}
                        className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                          active
                            ? 'bg-ink border-ink text-pureWhite'
                            : 'bg-warmCanvas border-borderNeutral text-ink hover:border-ink'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {errors.timeline && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.timeline.message}</span>
                  </p>
                )}
              </div>

              {/* 4. PROJECT DETAILS (REQUIRED MIN 20 CHARS) */}
              <div id="field-details" className="scroll-mt-28">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                  <label
                    htmlFor="project-details"
                    className="font-mono text-xs uppercase tracking-technical text-ink font-medium"
                  >
                    4. Project Details *
                  </label>
                  <span className="font-mono text-xs text-softGraphite tabular-nums">
                    {watchedDetails.trim().length}/20 min chars
                  </span>
                </div>
                <textarea
                  id="project-details"
                  rows={4}
                  aria-invalid={Boolean(errors.details)}
                  {...register('details')}
                  placeholder="What does your business do, and what should this project achieve? Add a link to your current site if you have one."
                  className="w-full rounded-control bg-warmCanvas border border-borderNeutral px-4 py-3 text-sm sm:text-base text-ink placeholder:text-softGraphite/75 focus:border-ink"
                />
                {errors.details && (
                  <p role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.details.message}</span>
                  </p>
                )}
              </div>

              {/* 5. CONTACT INFO */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div id="field-name" className="scroll-mt-28">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs uppercase tracking-technical text-ink font-medium block mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    {...register('name')}
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-control bg-warmCanvas border border-borderNeutral px-4 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 focus:border-ink"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name.message}</span>
                    </p>
                  )}
                </div>

                <div id="field-email" className="scroll-mt-28">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs uppercase tracking-technical text-ink font-medium block mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                    placeholder="you@company.com"
                    className="w-full min-h-[44px] rounded-control bg-warmCanvas border border-borderNeutral px-4 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 focus:border-ink"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="font-mono text-xs uppercase tracking-technical text-ink font-medium block mb-2"
                  >
                    WhatsApp (optional)
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    autoComplete="tel"
                    {...register('whatsapp')}
                    placeholder="+92 300 ..."
                    className="w-full min-h-[44px] rounded-control bg-warmCanvas border border-borderNeutral px-4 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 focus:border-ink"
                  />
                </div>
              </div>

              {/* LIVE BRIEF SUMMARY BOX */}
              <div className="rounded-control bg-warmCanvas border border-borderNeutral p-4">
                <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block mb-2">
                  LIVE BRIEF SUMMARY
                </span>
                <pre className="font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap break-words">
                  {liveBriefText}
                </pre>
              </div>

              {/* ARIA-LIVE SUBMISSION STATUS REGION */}
              <div aria-live="polite">
                {submitStatus === 'success' && (
                  <div className="rounded-control bg-warmCanvas border border-ink p-4 flex items-start gap-3 text-sm text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <div>
                      <p className="font-semibold">
                        Thanks, we received your brief. Expect a reply within 24 hours.
                      </p>
                      {cooldownSeconds > 0 && (
                        <p className="font-mono text-xs text-softGraphite mt-1">
                          Another submission enabled in {cooldownSeconds}s.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {submitStatus === 'whatsapp' && (
                  <div className="rounded-control bg-warmCanvas border border-ink p-4 space-y-3 text-sm text-ink">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
                        <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <div>
                        <p className="font-semibold">Your WhatsApp brief is ready.</p>
                        <p className="text-xs sm:text-sm text-softGraphite mt-1">
                          We opened WhatsApp with your project brief prefilled. If it did not open
                          automatically, use the options below.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {briefWhatsappHref && (
                        <a
                          href={briefWhatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => trackEvent('cta_whatsapp', { location: 'contact_fallback' })}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-electricLime border border-ink text-ink text-xs font-semibold hover:bg-ink hover:text-pureWhite transition-colors"
                        >
                          <span>Open WhatsApp Brief ↗</span>
                        </a>
                      )}
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          onClick={() => trackEvent('cta_email', { location: 'contact_fallback' })}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-pureWhite border border-borderNeutral hover:border-ink text-ink text-xs font-semibold transition-colors"
                        >
                          <span>Email Brief</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="rounded-control bg-warmCanvas border border-ink p-4 space-y-3 text-sm text-ink">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-5 h-5 text-ink shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <p className="font-medium">
                        Couldn&apos;t send that. Please message me on WhatsApp or email instead.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {briefWhatsappHref && (
                        <a
                          href={briefWhatsappHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-electricLime border border-ink text-ink text-xs font-semibold"
                        >
                          <span>Open WhatsApp Brief ↗</span>
                        </a>
                      )}
                      {mailtoHref && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-pureWhite border border-borderNeutral text-ink text-xs font-semibold"
                        >
                          <span>Email Brief</span>
                        </a>
                      )}
                      {SITE_CONFIG.email.trim() && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full bg-pureWhite border border-borderNeutral text-ink text-xs font-semibold"
                        >
                          <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* SUBMIT & SECONDARY WHATSAPP BRIEF ACTIONS */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitStatus === 'submitting' || cooldownSeconds > 0}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full border border-ink bg-ink hover:bg-electricLime text-pureWhite hover:text-ink disabled:opacity-60 disabled:cursor-not-allowed text-base font-semibold transition-colors"
                >
                  <span>
                    {submitStatus === 'submitting'
                      ? 'Sending Brief...'
                      : cooldownSeconds > 0
                      ? `Sent (${cooldownSeconds}s)`
                      : 'Send Project Details'}
                  </span>
                  {submitStatus !== 'submitting' && cooldownSeconds === 0 && (
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>

                {briefWhatsappHref && (
                  <a
                    href={briefWhatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent('cta_whatsapp', { location: 'contact_brief_whatsapp' })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-warmCanvas hover:border-ink border border-borderNeutral text-ink text-base font-semibold transition-colors"
                  >
                    <span>Send Brief via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 text-ink" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                )}
              </div>

              <p className="font-mono text-xs text-softGraphite">
                Your details stay private. No newsletters.{' '}
                <Link
                  to="/privacy"
                  className="text-ink underline decoration-ink underline-offset-4 hover:text-softGraphite"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS AFTER YOU SEND YOUR BRIEF (Pure White) */}
      <section className="py-14 sm:py-20 bg-pureWhite border-t border-borderNeutral">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite font-medium">
                AFTER YOU SEND
              </span>
            </div>
            <h2 className="font-section-h2 text-ink">
              What happens after you send{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                your brief.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {POST_BRIEF_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-card bg-warmCanvas/50 border border-borderNeutral p-6 space-y-2.5"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink bg-electricLime font-mono text-xs font-bold text-ink">
                  {step.num}
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="text-sm text-softGraphite leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
