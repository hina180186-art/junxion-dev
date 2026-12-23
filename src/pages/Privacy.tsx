import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

export function Privacy() {
  const emailAddress = SITE_CONFIG.email.trim();
  const whatsappUrl = getWhatsappUrl(
    `Hi JUNXION, I have a privacy enquiry regarding ${SITE_CONFIG.studioName}.`
  );
  const hasContactChannel = Boolean(emailAddress || whatsappUrl);

  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Privacy Policy — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      <section className="relative bg-architectural-grid pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-borderNeutral">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FadeUp immediate>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-0.5 w-4 bg-electricLime" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite">
                LEGAL
              </span>
            </div>
            <SplitHeadline as="h1" immediate className="font-display-hero text-ink mb-4">
              Privacy{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                Policy.
              </span>
            </SplitHeadline>
            <p className="font-mono text-xs uppercase tracking-technical text-softGraphite">
              Last updated: December 2026
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-warmCanvas">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              01 // INFORMATION COLLECTED
            </span>
            <h2 className="font-display text-xl font-bold text-ink">Information Collected</h2>
            <p className="font-body-fluid text-softGraphite">
              JUNXION collects only the details you voluntarily submit through the project brief
              form—your name, email address, optional WhatsApp number, selected service areas,
              budget range, timeline, and project notes—or information you share when reaching out
              directly via WhatsApp or email.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              02 // FORM PROCESSING &amp; HOSTING
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Form Processing &amp; Hosting
            </h2>
            <p className="font-body-fluid text-softGraphite">
              Contact form submissions are routed through Web3Forms and delivered to the JUNXION
              studio inbox solely for the purpose of reviewing and replying to your project enquiry.
              This website is hosted on Cloudflare, which may maintain standard server and access logs
              (such as IP address, browser user agent, and request timestamps) required to operate
              and secure hosting delivery.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              03 // THIRD-PARTY FONT REQUESTS
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Third-Party Font Requests
            </h2>
            <p className="font-body-fluid text-softGraphite">
              This website loads Plus Jakarta Sans, Fraunces, and JetBrains Mono from Google Fonts.
              When you open a page, your browser makes a direct HTTP request to Google Fonts servers
              to retrieve those stylesheet and font files.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              04 // DATA SHARING, MARKETING &amp; COOKIES
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Data Sharing, Marketing &amp; Cookies
            </h2>
            <p className="font-body-fluid text-softGraphite">
              Your details are never sold, rented, or added to email marketing lists or newsletters.
              This website currently runs no analytics script and sets no advertising, profiling, or
              third-party marketing cookies.
            </p>
          </article>

          {hasContactChannel && (
            <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
              <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
                05 // YOUR REQUESTS
              </span>
              <h2 className="font-display text-xl font-bold text-ink">Your Requests</h2>
              <p className="font-body-fluid text-softGraphite">
                You can request access to, correction of, or deletion of any enquiry details you
                have submitted at any time{' '}
                {emailAddress ? (
                  <>
                    by emailing{' '}
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-ink font-semibold underline decoration-ink underline-offset-4 hover:text-softGraphite"
                    >
                      {emailAddress}
                    </a>
                    .
                  </>
                ) : whatsappUrl ? (
                  <>
                    by contacting us via{' '}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-ink font-semibold underline decoration-ink underline-offset-4 hover:text-softGraphite"
                    >
                      WhatsApp
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </article>
          )}
        </div>
      </section>
    </div>
  );
}
