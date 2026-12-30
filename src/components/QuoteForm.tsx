import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, ArrowUpRight, Check, Loader2, MessageCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  type BudgetCurrency,
  getWhatsappUrl,
  SITE_CONFIG,
} from '../config/site';
import { submitWeb3FormsBrief } from '../lib/submitBrief';
import { trackEvent } from '../lib/analytics';

export const UNIFIED_SERVICES = [
  'Custom Website',
  'WordPress Website',
  'Shopify Store',
  'SEO & Google Growth',
  'AI UGC Video Ads',
  'Branding & Logo',
] as const;

const COUNTRY_CODES = [
  { code: '+92', label: '+92 PK' },
  { code: '+1', label: '+1 US' },
  { code: '+44', label: '+44 UK' },
  { code: '+971', label: '+971 UAE' },
  { code: '+966', label: '+966 SA' },
  { code: '', label: 'Other' },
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

function detectDefaultCountryCode(): string {
  return detectDefaultCurrency() === 'PKR' ? '+92' : '';
}

const formSchema = z.object({
  services: z.array(z.string()).min(1, 'Please select at least one service.'),
  name: z.string().trim().min(2, 'Please enter your name.'),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/[^0-9]/g, '');
        return digits.length >= 7 && digits.length <= 16;
      },
      { message: 'Please enter a valid WhatsApp or phone number.' }
    ),
  details: z.string().trim().optional(),
  budget: z.string().optional(),
  botcheck: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function QuoteForm({
  variant = 'contact',
  initialServices = ['Custom Website'],
  layoutGroupId = 'quote-currency-pill',
}: {
  variant?: 'home' | 'contact';
  initialServices?: string[];
  layoutGroupId?: string;
}) {
  const [currency, setCurrency] = useState<BudgetCurrency>(() => detectDefaultCurrency());
  const [countryCode, setCountryCode] = useState<string>(() => detectDefaultCountryCode());
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'
  >('idle');
  const [lastWaHref, setLastWaHref] = useState<string | null>(null);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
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

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const handleCurrencyChange = (next: BudgetCurrency) => {
    if (next === currency) return;
    setCurrency(next);
    setValue('budget', '');
  };

  const toggleService = (service: string) => {
    const exists = selectedServices.includes(service);
    const next = exists
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setValue('services', next, { shouldValidate: Boolean(errors.services) });
  };

  const formatPhone = (raw: string) => {
    const trimmed = raw.trim();
    if (!countryCode || trimmed.startsWith('+')) return trimmed;
    return `${countryCode} ${trimmed}`;
  };

  const prefilledWhatsappHref = useMemo(() => {
    const fullPhone = formatPhone(whatsappVal);
    const lines = [
      'Hi JUNXION, please send a fixed written quote:',
      selectedServices.length > 0 ? `Services: ${selectedServices.join(', ')}` : '',
      nameVal.trim() ? `Name: ${nameVal.trim()}` : '',
      fullPhone ? `WhatsApp: ${fullPhone}` : '',
      selectedBudget ? `Budget (${currency}): ${selectedBudget}` : '',
      detailsVal.trim() ? `Project: ${detailsVal.trim()}` : '',
    ].filter(Boolean);
    return getWhatsappUrl(lines.join('\n')) ?? SITE_CONFIG.whatsappDirectUrl;
  }, [selectedServices, nameVal, whatsappVal, countryCode, selectedBudget, currency, detailsVal]);

  const onSubmit = async (values: FormValues) => {
    setSubmitStatus('submitting');
    const fullPhone = formatPhone(values.whatsapp);
    const lines = [
      `Services: ${values.services.join(', ')}`,
      `Name: ${values.name.trim()}`,
      `WhatsApp: ${fullPhone}`,
      `Budget (${currency}): ${values.budget || 'Not specified'}`,
      values.details?.trim() ? `Project: ${values.details.trim()}` : '',
    ].filter(Boolean);

    const waUrl = getWhatsappUrl(`Hi JUNXION, here is my quote request:\n${lines.join('\n')}`);
    setLastWaHref(waUrl ?? SITE_CONFIG.whatsappDirectUrl);

    const result = await submitWeb3FormsBrief({
      subject: `Written Quote Request — ${values.name.trim()}`,
      name: values.name.trim(),
      whatsapp: fullPhone,
      services: values.services.join(', '),
      budget: values.budget ? `${values.budget} (${currency})` : 'Not specified',
      message: lines.join('\n'),
      botcheck: values.botcheck,
    });

    if (result.status === 'success' || result.status === 'honeypot') {
      setSubmitStatus('success');
      trackEvent('brief_submit', { currency, step_mode: variant });
    } else if (result.status === 'unconfigured') {
      setSubmitStatus('unconfigured');
    } else {
      setSubmitStatus('error');
    }
  };

  const handleReset = () => {
    reset({
      services: initialServices,
      name: '',
      whatsapp: '',
      details: '',
      budget: '',
      botcheck: '',
    });
    setSubmitStatus('idle');
  };

  if (submitStatus === 'success') {
    return (
      <div role="status" className="space-y-5 py-8 text-center sm:text-left">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-ink bg-electricLime text-ink sm:mx-0">
          <Check className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-ink">Quote request received.</h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/75">
            Thanks, {nameVal.trim() || 'there'}. Our team will reply within 24 hours with a clear
            fixed written quote.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-2 sm:justify-start">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite"
          >
            Send another request
          </button>
          <a
            href={lastWaHref ?? SITE_CONFIG.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-borderNeutral bg-warmCanvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {variant === 'contact' && (
        <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
          Quote Request Form
        </h3>
      )}

      {/* Hidden honeypot */}
      <input
        type="text"
        {...register('botcheck')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {/* 1. Service selection pills (all 6 real services) */}
      <div>
        <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
          1. What do you need?
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {UNIFIED_SERVICES.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-[0.97] sm:text-[13px] ${
                  active
                    ? 'border-ink bg-ink text-pureWhite'
                    : 'border-borderNeutral bg-warmCanvas/45 text-ink/85 hover:border-ink/45'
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
          <p className="mt-1.5 text-xs font-medium text-ink">{errors.services.message}</p>
        )}
      </div>

      {/* 2. Name + 3. WhatsApp with multi-country selector */}
      <div className={variant === 'home' ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : 'space-y-4'}>
        <div>
          <label
            htmlFor={`${layoutGroupId}-name`}
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            2. Your Name
          </label>
          <input
            id={`${layoutGroupId}-name`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...register('name')}
            aria-invalid={Boolean(errors.name)}
            className="mt-2 min-h-[46px] w-full rounded-[12px] border border-borderNeutral bg-pureWhite px-4 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-ink">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${layoutGroupId}-whatsapp`}
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            3. WhatsApp Number
          </label>
          <div className="mt-2 flex min-h-[46px] items-stretch overflow-hidden rounded-[12px] border border-borderNeutral bg-pureWhite focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15">
            <select
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="shrink-0 border-r border-borderNeutral bg-warmCanvas/60 px-2.5 font-mono text-xs font-semibold text-ink focus:outline-none"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.label} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id={`${layoutGroupId}-whatsapp`}
              type="tel"
              autoComplete="tel-national"
              placeholder={countryCode === '+92' ? '300 0000000' : 'Your number'}
              {...register('whatsapp')}
              aria-invalid={Boolean(errors.whatsapp)}
              className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-ink/45 focus:outline-none"
            />
          </div>
          {errors.whatsapp && (
            <p className="mt-1 text-xs font-medium text-ink">{errors.whatsapp.message}</p>
          )}
        </div>
      </div>

      {/* 4. Project details (shown on /contact) */}
      {variant === 'contact' && (
        <div>
          <label
            htmlFor={`${layoutGroupId}-details`}
            className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink"
          >
            4. Tell us about your project (Optional)
          </label>
          <textarea
            id={`${layoutGroupId}-details`}
            rows={3}
            placeholder="Briefly describe your business and goals..."
            {...register('details')}
            className="mt-2 w-full rounded-[12px] border border-borderNeutral bg-pureWhite px-4 py-3 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
          />
        </div>
      )}

      {/* 5. Budget selector with PKR / USD layoutId toggle */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
            {variant === 'contact' ? '5.' : '4.'} Estimated Budget (Optional)
          </span>
          <div
            role="group"
            aria-label="Select budget currency"
            className="relative inline-flex rounded-full border border-borderNeutral bg-warmCanvas p-0.5"
          >
            {(['PKR', 'USD'] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCurrencyChange(code)}
                  className={`relative z-10 min-h-[44px] min-w-[52px] rounded-full px-3.5 py-1 font-mono text-xs font-semibold transition-colors active:scale-[0.97] ${
                    active ? 'text-pureWhite' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={layoutGroupId}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-ink"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {budgetOptions.map((option) => {
            const active = selectedBudget === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setValue('budget', active ? '' : option)}
                className={`flex min-h-[44px] items-center justify-center rounded-[12px] border px-3 py-2 text-center text-xs font-semibold transition-colors active:scale-[0.97] ${
                  active
                    ? 'border-ink bg-ink text-pureWhite'
                    : 'border-borderNeutral bg-pureWhite text-ink/80 hover:border-ink/45'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline / Fallback Alert */}
      {(submitStatus === 'error' || submitStatus === 'unconfigured') && (
        <div
          role="alert"
          className="space-y-2.5 rounded-[14px] border border-ink bg-warmCanvas p-4 text-sm text-ink"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="font-medium leading-snug">
              Tap below to send your completed request straight on WhatsApp for an immediate reply.
            </p>
          </div>
          <a
            href={prefilledWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink bg-electricLime px-4 py-2 text-xs font-semibold text-ink hover:bg-ink hover:text-pureWhite"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Send via WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Submit */}
      <div className="pt-1">
        <button
          type="submit"
          disabled={submitStatus === 'submitting'}
          className="btn-shine-sweep group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-[transform,background-color] duration-150 hover:bg-softGraphite active:scale-[0.97] disabled:opacity-60"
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
        <p className="mt-2.5 text-center text-xs text-ink/60">
          Your details stay 100% private. Reply within 24 hours.
        </p>
      </div>
    </form>
  );
}
