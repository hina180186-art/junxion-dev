import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useReducedMotion } from '../MotionPrimitives';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  type BudgetCurrency,
  getWhatsappUrl,
  SITE_CONFIG,
} from '../../config/site';
import { submitWeb3FormsBrief } from '../../lib/submitBrief';
import { trackEvent } from '../../lib/analytics';

const SERVICE_PILLS = [
  'Custom Website',
  'WordPress Website',
  'Shopify Store',
  'AI UGC Video Ads',
  'Branding, Logo & Social Posts',
] as const;

function detectDefaultCurrency(): BudgetCurrency {
  if (typeof Intl !== 'undefined') {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz === 'Asia/Karachi') return 'PKR';
    } catch {
      // Ignore Intl errors
    }
  }
  if (typeof navigator !== 'undefined' && /-PK$/i.test(navigator.language || '')) {
    return 'PKR';
  }
  return 'USD';
}

const quoteSchema = z.object({
  service: z.string().min(1, 'Please choose what you need.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/[^0-9]/g, '').length >= 7,
      { message: 'Please enter a valid WhatsApp number.' }
    ),
  budget: z.string().optional(),
  botcheck: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export function RefQuoteHubSection() {
  const reducedMotion = useReducedMotion();
  const [currency, setCurrency] = useState<BudgetCurrency>(() => detectDefaultCurrency());
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [channelUsed, setChannelUsed] = useState<'web3forms' | 'whatsapp'>('whatsapp');
  const [lastWaHref, setLastWaHref] = useState<string | null>(null);

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      service: 'Shopify Store',
      name: '',
      whatsapp: '',
      budget: '',
      botcheck: '',
    },
  });

  const selectedService = watch('service');
  const selectedBudget = watch('budget') ?? '';

  useEffect(() => {
    if (selectedBudget && !(budgetOptions as readonly string[]).includes(selectedBudget)) {
      setValue('budget', '', { shouldValidate: false });
    }
  }, [currency, budgetOptions, selectedBudget, setValue]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (data: QuoteFormValues) => {
    if (data.botcheck && data.botcheck.trim().length > 0) return;

    setSubmitState('submitting');

    const budgetLine = data.budget ? `${data.budget} (${currency})` : 'Not specified';
    const waText = [
      'Hi JUNXION, please send a written quote:',
      `Service: ${data.service}`,
      `Name: ${data.name.trim()}`,
      `WhatsApp: ${data.whatsapp.trim()}`,
      `Budget: ${budgetLine}`,
    ].join('\n');

    const waHref = getWhatsappUrl(waText);
    setLastWaHref(waHref);

    const result = await submitWeb3FormsBrief({
      subject: `Written Quote Request — ${data.service}`,
      name: data.name,
      whatsapp: data.whatsapp,
      services: data.service,
      budget: budgetLine,
      message: `Homepage written quote request for ${data.service}.`,
      botcheck: data.botcheck,
    });

    if (result.status === 'honeypot') {
      setSubmitState('idle');
      return;
    }

    if (result.status === 'success') {
      setChannelUsed('web3forms');
      setSubmitState('success');
      trackEvent('brief_submit', {
        form: 'home_written_quote',
        channel: 'web3forms',
        service_type: data.service,
        currency,
      });
      return;
    }

    setChannelUsed('whatsapp');
    setSubmitState('success');
    trackEvent('brief_submit', {
      form: 'home_written_quote',
      channel: 'whatsapp',
      service_type: data.service,
      currency,
    });
    if (waHref) {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }
  };

  const directWaHref =
    getWhatsappUrl('Hi JUNXION, please share a fixed written quote for our project.') ??
    '/contact';

  return (
    <section
      id="quote-hub"
      aria-labelledby="quote-hub-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-electricLime py-16 text-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* LEFT COLUMN: Headline + Dark Obsidian WhatsApp Card */}
          <div className="space-y-7 lg:col-span-5">
            <div>
              <h2
                id="quote-hub-heading"
                className="font-display font-bold tracking-[-0.03em] text-ink"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.5rem)', lineHeight: 1.04 }}
              >
                Get your price in writing.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink/80 sm:text-lg">
                Tell us what you need. We reply within 24 hours with a clear, fixed quote.
              </p>
            </div>

            {/* Dark Obsidian WhatsApp Card */}
            <div className="rounded-[24px] border border-ink/20 bg-ink p-6 text-pureWhite shadow-[0_24px_60px_-20px_rgba(20,21,18,0.42)]">
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <picture>
                    <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                    <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                    <img
                      src="/images/director-mohid-480.webp"
                      alt="Mohid, Creative and Technical Director"
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-12 rounded-full border border-electricLime/65 object-cover object-top"
                    />
                  </picture>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink bg-[#25D366]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold leading-snug text-pureWhite">
                    {SITE_CONFIG.directorName}
                  </p>
                  <p className="text-xs text-pureWhite/70">
                    Online · {SITE_CONFIG.location}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-xs sm:text-sm text-pureWhite/90">
                  <Mail className="h-4 w-4 text-electricLime shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 text-xs font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
                      <span className="text-electricLime">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5">
                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_whatsapp', { location: 'quote_hub_card' })}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-electricLime px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-pureWhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Crisp White Written Quote Card */}
          <div className="rounded-[26px] border border-ink/15 bg-pureWhite p-6 shadow-[0_28px_68px_-24px_rgba(20,21,18,0.28)] sm:p-8 lg:col-span-7">
            {submitState === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[400px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={reducedMotion ? false : { scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-electricLime text-ink"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M5 13l4 4L19 7"
                      strokeDasharray={32}
                      initial={reducedMotion ? false : { strokeDashoffset: 32 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.45, delay: 0.1 }}
                    />
                  </svg>
                </motion.div>
                <h3 className="mt-5 font-display text-2xl font-bold text-ink">
                  {channelUsed === 'web3forms'
                    ? 'Written quote request received.'
                    : 'Your WhatsApp quote message is ready.'}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/75">
                  {channelUsed === 'web3forms'
                    ? 'We received your details and will reply within 24 hours with a clear fixed quote.'
                    : 'We opened WhatsApp with your details prefilled. Use the button below if needed.'}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {lastWaHref && (
                    <a
                      href={lastWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite hover:bg-softGraphite"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      reset({
                        service: 'Shopify Store',
                        name: '',
                        whatsapp: '',
                        budget: '',
                        botcheck: '',
                      });
                      setSubmitState('idle');
                    }}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-borderNeutral bg-warmCanvas px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink"
                  >
                    Send another request
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <input
                  type="text"
                  {...register('botcheck')}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* 1. What do you need? */}
                <div>
                  <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                    1. What do you need?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_PILLS.map((pill) => {
                      const active = selectedService === pill;
                      return (
                        <button
                          key={pill}
                          type="button"
                          onClick={() => setValue('service', pill, { shouldValidate: true })}
                          className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                            active
                              ? 'border-ink bg-ink text-electricLime'
                              : 'border-borderNeutral bg-warmCanvas/70 text-ink hover:border-ink'
                          }`}
                        >
                          {pill}
                        </button>
                      );
                    })}
                  </div>
                  {errors.service && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.service.message}</span>
                    </p>
                  )}
                </div>

                {/* 2. Your name */}
                <div>
                  <label
                    htmlFor="ref-quote-name"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                  >
                    2. Your name
                  </label>
                  <input
                    id="ref-quote-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    {...register('name')}
                    className="min-h-[48px] w-full rounded-xl border border-borderNeutral bg-warmCanvas/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:bg-pureWhite focus:outline-none focus:ring-2 focus:ring-ink"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.name.message}</span>
                    </p>
                  )}
                </div>

                {/* 3. WhatsApp number */}
                <div>
                  <label
                    htmlFor="ref-quote-whatsapp"
                    className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                  >
                    3. WhatsApp number
                  </label>
                  <input
                    id="ref-quote-whatsapp"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+92 300 0000000"
                    aria-invalid={Boolean(errors.whatsapp)}
                    {...register('whatsapp')}
                    className="min-h-[48px] w-full rounded-xl border border-borderNeutral bg-warmCanvas/60 px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:bg-pureWhite focus:outline-none focus:ring-2 focus:ring-ink"
                  />
                  {errors.whatsapp && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.whatsapp.message}</span>
                    </p>
                  )}
                </div>

                {/* 4. Budget (Optional) with PKR | USD toggle */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between gap-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      4. Budget (Optional)
                    </p>
                    <div
                      role="group"
                      aria-label="Budget currency"
                      className="inline-flex rounded-full border border-borderNeutral bg-warmCanvas p-0.5"
                    >
                      {(['PKR', 'USD'] as const).map((cur) => (
                        <button
                          key={cur}
                          type="button"
                          onClick={() => setCurrency(cur)}
                          className={`min-h-[34px] rounded-full px-3.5 font-mono text-xs font-bold transition-colors ${
                            currency === cur
                              ? 'bg-ink text-electricLime'
                              : 'text-[#141512]/70 hover:text-[#141512]'
                          }`}
                        >
                          {cur}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {budgetOptions.map((opt) => {
                      const active = selectedBudget === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setValue('budget', active ? '' : opt, { shouldValidate: false })
                          }
                          className={`min-h-[44px] rounded-xl border px-3 py-2 text-center text-xs font-semibold tabular-nums transition-colors ${
                            active
                              ? 'border-ink bg-electricLime text-ink'
                              : 'border-borderNeutral bg-warmCanvas/60 text-ink/85 hover:border-ink'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending request...</span>
                    </>
                  ) : (
                    <>
                      <span>Get my written quote</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
