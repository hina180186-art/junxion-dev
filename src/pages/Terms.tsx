import { Link } from 'react-router-dom';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

export function Terms() {
  return (
    <div className="bg-warmCanvas text-ink">
      <SeoHead
        title="Terms of Service — JUNXION Digital Studio | Websites, Apps & AI Automation"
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
              Terms of{' '}
              <span className="font-serif italic font-normal text-ink underline decoration-electricLime decoration-4 underline-offset-4 lg:whitespace-nowrap">
                Service.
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
              01 // SCOPE &amp; AGREEMENTS
            </span>
            <h2 className="font-display text-xl font-bold text-ink">Scope &amp; Proposals</h2>
            <p className="font-body-fluid text-softGraphite">
              Every client engagement with JUNXION Digital Studio is governed by a written project
              proposal outlining deliverables, milestones, timeline estimates, and fee terms agreed
              upon in writing before work begins. Requests outside the agreed scope are estimated
              separately prior to implementation.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              02 // PAYMENT &amp; MILESTONES
            </span>
            <h2 className="font-display text-xl font-bold text-ink">Payment Structure</h2>
            <p className="font-body-fluid text-softGraphite">
              Payment schedules, deposit requirements, and milestone invoicing are defined
              specifically inside each written project proposal and mutual agreement.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              03 // FEEDBACK &amp; REMOTE DELIVERY
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Checkpoints &amp; Remote Delivery
            </h2>
            <p className="font-body-fluid text-softGraphite">
              Revision rounds, checkpoint approvals, and communication cadence are set out in each
              individual project agreement. Projects are delivered remotely across time zones via
              email and WhatsApp.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              04 // INTELLECTUAL PROPERTY &amp; THIRD-PARTY LICENCES
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Deliverables &amp; Third-Party Licences
            </h2>
            <p className="font-body-fluid text-softGraphite">
              Deliverable rights and asset handover terms are specified in each project agreement
              following settlement of agreed fees. Third-party software, fonts, APIs, hosting
              platforms, and external media remain subject to their respective licence terms.
            </p>
          </article>

          <article className="rounded-card bg-pureWhite border border-borderNeutral p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical text-softGraphite block tabular-nums">
              05 // NO GUARANTEE OF BUSINESS RESULTS
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              No Guarantee of Business Results
            </h2>
            <p className="font-body-fluid text-softGraphite">
              JUNXION designs and engineers websites, applications, and creative assets to high
              usability and quality standards, but makes no guarantee of revenue, search engine
              rankings, traffic volume, ad campaign return, or commercial results after launch.
            </p>
          </article>

          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-softGraphite underline decoration-ink underline-offset-4 transition-colors"
            >
              <span>Questions about terms? Get in touch →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
