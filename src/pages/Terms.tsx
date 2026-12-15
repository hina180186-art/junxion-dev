import { Link } from 'react-router-dom';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { DEFAULT_SEO_DESCRIPTION, SeoHead } from '../components/SeoHead';

export function Terms() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Terms of Service — JUNXION Digital Studio | Websites, Apps & AI Automation"
        description={DEFAULT_SEO_DESCRIPTION}
      />

      <section className="relative bg-architectural-grid pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#E6E0D4]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FadeUp immediate>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#66615A] block mb-4">
              LEGAL
            </span>
            <SplitHeadline as="h1" immediate className="font-display-hero text-[#161513] mb-4">
              Terms of{' '}
              <span className="font-serif italic font-normal text-[#B54D28] lg:whitespace-nowrap">
                Service.
              </span>
            </SplitHeadline>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#66615A]">
              Last updated: December 2026
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#FAF8F3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              01 // SCOPE &amp; AGREEMENTS
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">Scope &amp; Proposals</h2>
            <p className="font-body-fluid text-[#66615A]">
              Every client engagement with JUNXION Digital Studio is governed by a written project
              proposal outlining deliverables, milestones, timeline estimates, and fee terms agreed
              upon in writing before work begins. Requests outside the agreed scope are estimated
              separately prior to implementation.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              02 // PAYMENT &amp; MILESTONES
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">Payment Structure</h2>
            <p className="font-body-fluid text-[#66615A]">
              Payment schedules, deposit requirements, and milestone invoicing are defined
              specifically inside each written project proposal and mutual agreement.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              03 // FEEDBACK &amp; REMOTE DELIVERY
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Checkpoints &amp; Remote Delivery
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Revision rounds, checkpoint approvals, and communication cadence are set out in each
              individual project agreement. Projects are delivered remotely across time zones via
              email and WhatsApp.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              04 // INTELLECTUAL PROPERTY &amp; THIRD-PARTY LICENCES
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Deliverables &amp; Third-Party Licences
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Deliverable rights and asset handover terms are specified in each project agreement
              following settlement of agreed fees. Third-party software, fonts, APIs, hosting
              platforms, and external media remain subject to their respective licence terms.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              05 // NO GUARANTEE OF BUSINESS RESULTS
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              No Guarantee of Business Results
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              JUNXION designs and engineers websites, applications, and creative assets to high
              usability and quality standards, but makes no guarantee of revenue, search engine
              rankings, traffic volume, ad campaign return, or commercial results after launch.
            </p>
          </article>

          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B54D28] hover:text-[#9A3F1F] underline underline-offset-4"
            >
              <span>Questions about terms? Get in touch →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
