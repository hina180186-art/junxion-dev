import { getWhatsappUrl, SITE_CONFIG } from '../config/site';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function Privacy() {
  const emailAddress = SITE_CONFIG.email.trim();
  const whatsappUrl = getWhatsappUrl(
    `Hi Mohid, I have a privacy enquiry regarding ${SITE_CONFIG.studioName}.`
  );
  const hasContactChannel = Boolean(emailAddress || whatsappUrl);

  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Privacy Policy — JUNXION DIGITAL STUDIO"
        description="Privacy policy explaining how project enquiry details, Web3Forms submissions, Cloudflare Pages hosting, and Google Fonts requests are handled on junxion.dev."
      />

      <section className="relative bg-architectural-grid pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FadeUp immediate>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
              LEGAL
            </span>
            <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-4">
              Privacy{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                Policy.
              </span>
            </SplitHeadline>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A]">
              Last updated: December 2026
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[#FAF8F3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              01 // INFORMATION COLLECTED
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">Information Collected</h2>
            <p className="font-body-fluid text-[#66615A]">
              JUNXION collects only the details you voluntarily submit through the project brief
              form—your name, email address, optional WhatsApp number, selected service areas,
              budget range, timeline, and project notes—or information you share when reaching out
              directly via WhatsApp or email.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              02 // FORM PROCESSING &amp; HOSTING
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Form Processing &amp; Hosting
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Contact form submissions are routed through Web3Forms and delivered to the JUNXION
              studio inbox solely for the purpose of reviewing and replying to your project enquiry.
              This website is hosted on Cloudflare Pages, which may maintain standard server and access logs
              (such as IP address, browser user agent, and request timestamps) required to operate
              and secure hosting delivery.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              03 // THIRD-PARTY FONT REQUESTS
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Third-Party Font Requests
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              This website loads Plus Jakarta Sans, Fraunces, and JetBrains Mono from Google Fonts.
              When you open a page, your browser makes a direct HTTP request to Google Fonts servers
              to retrieve those stylesheet and font files.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              04 // DATA SHARING, MARKETING &amp; COOKIES
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Data Sharing, Marketing &amp; Cookies
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Your details are never sold, rented, or added to email marketing lists or newsletters.
              This website currently runs no analytics script and sets no advertising, profiling, or
              third-party marketing cookies.
            </p>
          </article>

          {hasContactChannel && (
            <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
                05 // YOUR REQUESTS
              </span>
              <h2 className="font-sans text-xl font-bold text-[#161513]">Your Requests</h2>
              <p className="font-body-fluid text-[#66615A]">
                You can request access to, correction of, or deletion of any enquiry details you
                have submitted at any time{' '}
                {emailAddress ? (
                  <>
                    by emailing{' '}
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-[#161513] font-semibold underline decoration-[#B54D28] underline-offset-4 hover:text-[#B54D28]"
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
                      className="text-[#161513] font-semibold underline decoration-[#B54D28] underline-offset-4 hover:text-[#B54D28]"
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
