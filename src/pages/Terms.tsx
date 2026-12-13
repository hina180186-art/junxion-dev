import { Link } from 'react-router-dom';
import { FadeUp, SplitHeadline } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function Terms() {
  return (
    <div className="bg-[#FAF8F3] text-[#161513]">
      <SeoHead
        title="Terms of Service — JUNXION DIGITAL STUDIO"
        description="Terms governing project scope, fixed quotes, 50/50 payment milestones, revision checkpoints, intellectual property ownership, and third-party licences."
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

      <section className="py-24 md:py-32 bg-[#FAF8F3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              01 // SCOPE &amp; QUOTES
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">Scope &amp; Quotes</h2>
            <p className="font-body-fluid text-[#66615A]">
              Every client engagement with JUNXION Digital Studio is governed by a written project
              scope, dated delivery timeline, and fixed quote agreed upon in writing before work
              begins. Work outside the agreed scope is quoted separately as an amendment before it
              starts.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              02 // PAYMENT STRUCTURE
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">Payment Structure</h2>
            <p className="font-body-fluid text-[#66615A]">
              Standard projects require 50% upfront to reserve schedule capacity and commence work,
              with the remaining 50% due upon launch and handover. Larger multi-phase builds may use
              an agreed milestone payment schedule defined in the written proposal.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              03 // REVISIONS &amp; REMOTE DELIVERY
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Revisions &amp; Remote Delivery
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Each project includes defined revision rounds aligned to scheduled checkpoints so
              direction is approved progressively. All projects are delivered remotely across time
              zones, with asynchronous updates provided via WhatsApp or email.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#E6E0D4] p-7 sm:p-9 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B54D28] block">
              04 // OWNERSHIP &amp; THIRD-PARTY LICENCES
            </span>
            <h2 className="font-sans text-xl font-bold text-[#161513]">
              Ownership &amp; Third-Party Licences
            </h2>
            <p className="font-body-fluid text-[#66615A]">
              Full ownership of custom source code, design files, and project accounts created under
              the agreed scope transfers to the client upon receipt of final payment. Any
              third-party materials included in a build—such as typefaces, stock photography, APIs,
              or AI generation tools—remain governed by their respective third-party licence terms.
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
              JUNXION designs and builds websites, applications, and creative assets to clear
              usability and conversion standards, but makes no guarantee of specific revenue,
              search rankings, traffic volume, ad campaign performance, or commercial outcomes after
              launch.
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
