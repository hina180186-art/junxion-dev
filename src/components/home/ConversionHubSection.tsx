import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { ElasticAnchor, ElasticButton } from '../ui/ElasticButton';
import { useReducedMotion } from '../MotionPrimitives';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  type BudgetCurrency,
  getWhatsappUrl,
  SITE_CONFIG,
} from '../../config/site';
import { submitWeb3FormsBrief } from '../../lib/submitBrief';
import { trackEvent } from '../../lib/analytics';

const QUICK_TOPICS = [
  'WordPress',
  'Shopify Store',
  'Custom Site',
  'AI WhatsApp Bot',
  'Branding & Logo',
  'SEO & UGC Ads',
] as const;

const PLATFORM_CHIPS = [
  'WordPress',
  'Shopify',
  'Custom React',
  'AI WhatsApp Bot',
  'Branding & Ads',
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
  platform: z.string().min(1, 'Pick a platform or service.'),
  budget: z.string().min(1, 'Select a budget range.'),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/[^0-9]/g, '').length >= 7,
      { message: 'Enter a valid WhatsApp number.' }
    ),
  name: z.string().trim().min(2, 'Enter your name.'),
  botcheck: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export function ConversionHubSection() {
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
      platform: 'Shopify',
      budget: BUDGET_OPTIONS_BY_CURRENCY[detectDefaultCurrency()][1],
      whatsapp: '',
      name: '',
      botcheck: '',
    },
  });

  const selectedPlatform = watch('platform');
  const selectedBudget = watch('budget');

  useEffect(() => {
    if (!(budgetOptions as readonly string[]).includes(selectedBudget)) {
      setValue('budget', budgetOptions[1] ?? budgetOptions[0], { shouldValidate: false });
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

    const waText = [
      'Hi JUNXION, please share a fixed quote & timeline:',
      `Platform: ${data.platform}`,
      `Budget (${currency}): ${data.budget}`,
      `Name: ${data.name.trim()}`,
      `WhatsApp: ${data.whatsapp.trim()}`,
    ].join('\n');

    const waHref = getWhatsappUrl(waText);
    setLastWaHref(waHref);

    const result = await submitWeb3FormsBrief({
      subject: `New 30s Quote Request — ${data.platform}`,
      name: data.name,
      whatsapp: data.whatsapp,
      services: data.platform,
      budget: `${data.budget} (${currency})`,
      message: `30-second homepage quote card request for ${data.platform}.`,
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
        form: 'home_quote_card',
        channel: 'web3forms',
        service_type: data.platform,
        currency,
      });
      return;
    }

    setChannelUsed('whatsapp');
    setSubmitState('success');
    trackEvent('brief_submit', {
      form: 'home_quote_card',
      channel: 'whatsapp',
      service_type: data.platform,
      currency,
    });
    if (waHref) {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }
  };

  const directWaHref =
    getWhatsappUrl('Hi JUNXION, we would like a clear price and timeline for our project.') ??
    '/contact';

  return (
    <section
      id="quote-hub"
      aria-labelledby="quote-hub-heading"
      className="relative scroll-mt-20 overflow-x-clip bg-warmCanvas py-14 text-ink sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink/65">
            — Start Today
          </p>
          <h2
            id="quote-hub-heading"
            className="mt-3 font-display font-bold tracking-[-0.03em] text-ink"
            style={{ fontSize: 'clamp(1.9rem, 4.2vw, 3.35rem)', lineHeight: 1.06 }}
          >
            Get a clear price &amp; timeline in{' '}
            <span className="font-serif font-normal italic underline decoration-electricLime decoration-4 underline-offset-4 whitespace-nowrap">
              30 seconds.
            </span>
          </h2>
        </div>

        {/* Balanced Equal-Height 2-Column Split */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* LEFT: Dark Glassmorphism Direct WhatsApp Card with Green Glass Shades */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-electricLime/30 bg-ink/95 p-6 text-pureWhite shadow-[0_28px_70px_-24px_rgba(20,21,18,0.65)] backdrop-blur-2xl sm:rounded-[30px] sm:p-8 lg:col-span-5">
            {/* Soft diffused green corner glass glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-electricLime/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-electricLime/14 blur-3xl"
            />

            <div className="relative space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-electricLime">
                  Direct WhatsApp
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-pureWhite sm:text-3xl">
                  Chat directly on WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pureWhite/75">
                  Fastest way to ask a question, compare platforms, or request a fixed written quote.
                </p>
              </div>

              <ElasticAnchor
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                tone="lime"
                size="lg"
                className="w-full"
                onClick={() => trackEvent('cta_whatsapp', { location: 'quote_hub_card' })}
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Chat on WhatsApp Now</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </ElasticAnchor>

              {/* 6 Interactive Frosted-Glass Topic Pills */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/60">
                  Quick-start a chat about
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {QUICK_TOPICS.map((topic) => {
                    const href =
                      getWhatsappUrl(
                        `Hi JUNXION, we'd like a quote and timeline for ${topic}.`
                      ) ?? '/contact';
                    return (
                      <motion.a
                        key={topic}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={reducedMotion ? undefined : { scale: 1.04, y: -1 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 460, damping: 22 }}
                        onClick={() =>
                          trackEvent('cta_whatsapp', { location: 'quote_hub_topic', topic })
                        }
                        className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-pureWhite/90 backdrop-blur-md transition-colors hover:border-electricLime hover:bg-electricLime/20 hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
                      >
                        {topic}
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Copyable email pill */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 text-xs sm:text-sm text-pureWhite/90">
                  <Mail className="h-4 w-4 text-electricLime shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 text-xs font-semibold text-pureWhite transition-colors hover:border-electricLime hover:text-electricLime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electricLime"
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
            </div>

            {/* Bottom Real Director Avatar Trust Row */}
            <div className="relative mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
              <picture className="shrink-0">
                <source type="image/avif" srcSet="/images/director-mohid-480.avif" />
                <source type="image/webp" srcSet="/images/director-mohid-480.webp" />
                <img
                  src="/images/director-mohid-480.webp"
                  alt="Mr. Mohid, Creative and Technical Director"
                  width={42}
                  height={42}
                  loading="lazy"
                  decoding="async"
                  className="h-[42px] w-[42px] rounded-full border border-electricLime/60 object-cover object-top"
                />
              </picture>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-pureWhite leading-snug">
                  Led by {SITE_CONFIG.directorName}
                </p>
                <p className="text-xs text-pureWhite/70 leading-snug">
                  {SITE_CONFIG.location} · {SITE_CONFIG.coverage}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Crisp White 30-Second Quote Card (Preserves Web3Forms + zod) */}
          <div className="flex flex-col rounded-[26px] border border-borderNeutral bg-pureWhite p-6 shadow-card sm:rounded-[30px] sm:p-8 lg:col-span-7">
            {submitState === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[420px] flex-1 flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={reducedMotion ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-electricLime text-ink"
                >
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                    ? 'Quote request received.'
                    : 'Your WhatsApp quote request is ready.'}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/75">
                  {channelUsed === 'web3forms'
                    ? 'We received your details and will reply on WhatsApp with clear pricing and timeline within 24 hours.'
                    : 'We opened WhatsApp with your details prefilled. Use the button below if the window did not open automatically.'}
                </p>
                <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                  {lastWaHref && (
                    <ElasticAnchor
                      href={lastWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      tone="ink"
                      size="md"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </ElasticAnchor>
                  )}
                  <ElasticButton
                    tone="glass-light"
                    size="md"
                    onClick={() => {
                      reset({
                        platform: 'Shopify',
                        budget: budgetOptions[1] ?? budgetOptions[0],
                        whatsapp: '',
                        name: '',
                        botcheck: '',
                      });
                      setSubmitState('idle');
                    }}
                  >
                    Send Another Request
                  </ElasticButton>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col justify-between gap-5">
                <input
                  type="text"
                  {...register('botcheck')}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="space-y-5">
                  {/* 1. Platform chips */}
                  <div>
                    <p className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      1. Choose your platform
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PLATFORM_CHIPS.map((chip) => {
                        const active = selectedPlatform === chip;
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => setValue('platform', chip, { shouldValidate: true })}
                            className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                              active
                                ? 'border-ink bg-ink text-electricLime'
                                : 'border-borderNeutral bg-warmCanvas/70 text-ink hover:border-ink'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                    {errors.platform && (
                      <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.platform.message}</span>
                      </p>
                    )}
                  </div>

                  {/* 2. Budget + PKR/USD toggle */}
                  <div>
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                        2. Budget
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
                                : 'text-ink/70 hover:text-ink'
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
                            onClick={() => setValue('budget', opt, { shouldValidate: true })}
                            className={`min-h-[44px] rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-colors tabular-nums ${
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

                  {/* 3 & 4. WhatsApp Number + Name */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="home-quote-whatsapp"
                        className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                      >
                        3. WhatsApp Number *
                      </label>
                      <input
                        id="home-quote-whatsapp"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+92 300 0000000"
                        aria-invalid={Boolean(errors.whatsapp)}
                        {...register('whatsapp')}
                        className="min-h-[48px] w-full rounded-xl border border-borderNeutral bg-warmCanvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:bg-pureWhite focus:outline-none focus:ring-2 focus:ring-ink"
                      />
                      {errors.whatsapp && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.whatsapp.message}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="home-quote-name"
                        className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink"
                      >
                        4. Your Name *
                      </label>
                      <input
                        id="home-quote-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        {...register('name')}
                        className="min-h-[48px] w-full rounded-xl border border-borderNeutral bg-warmCanvas/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:bg-pureWhite focus:outline-none focus:ring-2 focus:ring-ink"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.name.message}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <ElasticButton
                    type="submit"
                    tone="ink"
                    size="lg"
                    disabled={submitState === 'submitting'}
                    className="w-full"
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Preparing Quote...</span>
                      </>
                    ) : (
                      <>
                        <span>Get a Fixed Quote</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </>
                    )}
                  </ElasticButton>
                  <p className="text-center text-xs text-ink/60">
                    Prefer instant chat?{' '}
                    <a
                      href={directWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline decoration-electricLime decoration-2 underline-offset-2 hover:decoration-ink"
                    >
                      Send directly on WhatsApp
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
