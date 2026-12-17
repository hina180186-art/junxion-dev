import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { getWhatsappUrl } from '../../config/site';
import { submitWeb3FormsBrief } from '../../lib/submitBrief';
import { trackEvent } from '../../lib/analytics';

const BRIEF_SERVICE_OPTIONS = [
  'Website',
  'E-commerce',
  'App',
  'Branding',
  'Ads & SEO',
  'Automation',
  'Not sure yet',
] as const;

const miniBriefSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  whatsapp: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/[^0-9]/g, '');
        return digits.length >= 7;
      },
      { message: 'Please enter a valid WhatsApp number.' }
    ),
  need: z.string().min(1, 'Please select what you need.'),
  message: z.string().trim().max(240, 'Keep your note under 240 characters.').optional(),
  botcheck: z.string().optional(),
});

type MiniBriefValues = z.infer<typeof miniBriefSchema>;

export function FinalCtaBriefCard() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [channelUsed, setChannelUsed] = useState<'web3forms' | 'whatsapp'>('whatsapp');
  const [lastWhatsappHref, setLastWhatsappHref] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const shouldFocusNameRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MiniBriefValues>({
    resolver: zodResolver(miniBriefSchema),
    defaultValues: {
      name: '',
      whatsapp: '',
      need: '',
      message: '',
      botcheck: '',
    },
  });

  const { ref: nameRegisterRef, ...nameFieldProps } = register('name');

  useEffect(() => {
    if (submitState === 'idle' && shouldFocusNameRef.current) {
      shouldFocusNameRef.current = false;
      requestAnimationFrame(() => {
        nameInputRef.current?.focus();
      });
    }
  }, [submitState]);

  const onSubmit = async (data: MiniBriefValues) => {
    if (data.botcheck && data.botcheck.trim().length > 0) {
      return;
    }

    setSubmitState('submitting');

    const noteLine = data.message?.trim();
    const waText = [
      `Hi Mohid, here is my project brief from JUNXION:`,
      `Name: ${data.name.trim()}`,
      `WhatsApp: ${data.whatsapp.trim()}`,
      `Need: ${data.need}`,
      ...(noteLine ? [`Note: ${noteLine}`] : []),
    ].join('\n');

    const waHref = getWhatsappUrl(waText);
    setLastWhatsappHref(waHref);

    const result = await submitWeb3FormsBrief({
      subject: `New JUNXION mini brief (${data.need})`,
      name: data.name,
      whatsapp: data.whatsapp,
      services: data.need,
      message: noteLine || `Mini brief request for ${data.need}`,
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
        form: 'cta_mini_brief',
        channel: 'web3forms',
        service_type: data.need,
      });
      return;
    }

    // No active endpoint configured (or endpoint failed): open prefilled WhatsApp message
    setChannelUsed('whatsapp');
    setSubmitState('success');
    trackEvent('brief_submit', {
      form: 'cta_mini_brief',
      channel: 'whatsapp',
      service_type: data.need,
    });

    if (waHref) {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReset = () => {
    shouldFocusNameRef.current = true;
    reset();
    setSubmitState('idle');
    setLastWhatsappHref(null);
  };

  if (submitState === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[434px] w-full flex-col justify-between rounded-card-lg border border-ink bg-pureWhite p-6 text-ink shadow-floating sm:min-h-[388px] sm:p-7"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink bg-electricLime text-ink">
            <CheckCircle2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-xl font-bold tracking-editorial text-ink">
              {channelUsed === 'web3forms'
                ? 'Thanks, we received your brief. Expect a reply within 24 hours.'
                : 'Your WhatsApp brief is ready.'}
            </h3>
            {channelUsed === 'whatsapp' && (
              <p className="mt-2 text-sm leading-relaxed text-softGraphite">
                We opened WhatsApp with your project details prefilled. If the window did not open
                automatically, use the button below.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {channelUsed === 'whatsapp' && lastWhatsappHref && (
            <a
              href={lastWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('cta_whatsapp', { location: 'cta_brief_success' })}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
              <span>Open WhatsApp Brief</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-borderNeutral bg-warmCanvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Send another brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex min-h-[434px] w-full flex-col justify-between rounded-card-lg border border-ink bg-pureWhite p-5 text-ink shadow-floating sm:min-h-[388px] sm:p-7"
    >
      {/* Hidden honeypot field */}
      <input
        type="text"
        {...register('botcheck')}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="cta-brief-name"
              className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-technical text-ink"
            >
              Name *
            </label>
            <input
              id="cta-brief-name"
              type="text"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'cta-brief-name-error' : undefined}
              placeholder="Your name"
              {...nameFieldProps}
              ref={(el) => {
                nameRegisterRef(el);
                nameInputRef.current = el;
              }}
              className="min-h-[48px] w-full rounded-control border border-borderNeutral bg-warmCanvas px-3.5 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink"
            />
            {errors.name && (
              <p
                id="cta-brief-name-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name.message}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="cta-brief-whatsapp"
              className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-technical text-ink"
            >
              WhatsApp number *
            </label>
            <input
              id="cta-brief-whatsapp"
              type="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.whatsapp)}
              aria-describedby={errors.whatsapp ? 'cta-brief-whatsapp-error' : undefined}
              placeholder="+92 300 0000000"
              {...register('whatsapp')}
              className="min-h-[48px] w-full rounded-control border border-borderNeutral bg-warmCanvas px-3.5 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink"
            />
            {errors.whatsapp && (
              <p
                id="cta-brief-whatsapp-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.whatsapp.message}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="cta-brief-need"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-technical text-ink"
          >
            What do you need? *
          </label>
          <select
            id="cta-brief-need"
            aria-invalid={Boolean(errors.need)}
            aria-describedby={errors.need ? 'cta-brief-need-error' : undefined}
            {...register('need')}
            className="min-h-[48px] w-full rounded-control border border-borderNeutral bg-warmCanvas px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink"
          >
            <option value="">Select what you need</option>
            {BRIEF_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.need && (
            <p
              id="cta-brief-need-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.need.message}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cta-brief-message"
            className="mb-1.5 block font-mono text-xs font-semibold uppercase tracking-technical text-ink"
          >
            Project note (optional)
          </label>
          <input
            id="cta-brief-message"
            type="text"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'cta-brief-message-error' : undefined}
            placeholder="One line about your business or goal"
            {...register('message')}
            className="min-h-[48px] w-full rounded-control border border-borderNeutral bg-warmCanvas px-3.5 py-2.5 text-sm text-ink placeholder:text-softGraphite/75 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink"
          />
          {errors.message && (
            <p
              id="cta-brief-message-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-pureWhite transition-colors hover:bg-softGraphite disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          {submitState === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending my brief...</span>
            </>
          ) : (
            <>
              <span>Send my brief</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
