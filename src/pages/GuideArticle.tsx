import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { SeoHead, type JsonLdObject } from '../components/SeoHead';
import { getGuideBySlug, GUIDE_AUTHOR, GUIDES } from '../data/guides';
import { getWhatsappUrl, SITE_CONFIG } from '../config/site';

export function GuideArticle() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!guide) {
    return (
      <div className="bg-warmCanvas px-4 py-24 text-center text-ink">
        <SeoHead
          title="Guide Not Found | JUNXION Digital Studio"
          description="Browse all JUNXION guides on website costs, platforms, local SEO, Shopify COD, and AI UGC ads."
          noIndex
        />
        <h1 className="font-display text-3xl font-bold">Guide not found</h1>
        <p className="mt-3 text-sm text-ink/70">Explore our full library of plain-English guides.</p>
        <Link
          to="/guides"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-pureWhite"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all guides</span>
        </Link>
      </div>
    );
  }

  const pageUrl = `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/guides/${guide.slug}`;
  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);
  const waHref =
    getWhatsappUrl(`Hi JUNXION, I just read "${guide.title}" and would like a fixed written quote.`) ??
    SITE_CONFIG.whatsappDirectUrl;

  const jsonLd: JsonLdObject[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: guide.title,
      description: guide.seoDescription,
      datePublished: guide.publishedDate,
      dateModified: guide.updatedDate,
      mainEntityOfPage: pageUrl,
      url: pageUrl,
      author: {
        '@type': 'Person',
        name: GUIDE_AUTHOR.name,
        jobTitle: 'Founder & Creative Technical Director',
        url: GUIDE_AUTHOR.url,
      },
      publisher: {
        '@type': 'Organization',
        name: 'JUNXION Digital Studio',
        url: SITE_CONFIG.siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_CONFIG.siteUrl}/images/junxion-logo.png`,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://junxion.dev/guides' },
        { '@type': 'ListItem', position: 3, name: guide.title, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];

  return (
    <article className="bg-warmCanvas text-ink">
      <SeoHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        canonicalPath={`/guides/${guide.slug}`}
        jsonLd={jsonLd}
      />

      {/* ARTICLE HERO */}
      <header className="bg-ink pb-12 pt-24 text-pureWhite sm:pb-16 sm:pt-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/guides"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-pureWhite/65 transition-colors hover:text-electricLime"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Guides</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-electricLime/40 bg-electricLime/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-electricLime">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-pureWhite/60">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {guide.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-pureWhite">
            {guide.title}
          </h1>

          {/* Visible Author Byline & Dates */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-pureWhite/70">
            <span>
              By{' '}
              <Link to="/studio" className="font-semibold text-pureWhite underline decoration-electricLime/60 underline-offset-4 hover:text-electricLime">
                {GUIDE_AUTHOR.name}
              </Link>{' '}
              — Founder &amp; Creative Technical Director, JUNXION
            </span>
            <span>Published: December 30, 2026</span>
            <span>Last updated: December 30, 2026</span>
          </div>

          {/* TL;DR / Key Takeaway Box */}
          <div className="mt-7 rounded-2xl border border-electricLime/45 bg-electricLime/[0.08] p-5 sm:p-6">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-electricLime">
              TL;DR · Key Takeaway
            </p>
            <p className="mt-2 text-sm leading-relaxed text-pureWhite/90 sm:text-base">
              {guide.tldr}
            </p>
          </div>
        </div>
      </header>

      {/* MAIN EDITORIAL CONTENT */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-12">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-[1.72] text-ink/82">
                {section.directAnswer}
              </p>

              {section.bullets && (
                <ul className="mt-5 space-y-2.5 rounded-2xl border border-borderNeutral bg-pureWhite p-5 sm:p-6">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/82">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.ordered && (
                <ol className="mt-5 space-y-3 rounded-2xl border border-borderNeutral bg-pureWhite p-5 sm:p-6">
                  {section.ordered.map((item, i) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/82">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[11px] font-bold text-electricLime">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ol>
              )}

              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/15 bg-pureWhite shadow-sm">
                  <table className="w-full min-w-[580px] text-left text-sm">
                    <thead className="bg-ink text-pureWhite">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3.5 font-display text-xs font-bold uppercase tracking-[0.06em]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-borderNeutral">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-warmCanvas/40' : 'bg-pureWhite'}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 leading-snug ${
                                cIdx === 0 ? 'font-semibold text-ink' : 'text-ink/80'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {/* CONTEXTUAL SERVICE CALLOUT */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/15 bg-pureWhite p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/60">
                Related Service
              </p>
              <p className="mt-1 font-display text-lg font-bold text-ink">
                Need help with {guide.relatedService.label}?
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to={guide.relatedService.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-semibold text-pureWhite hover:bg-softGraphite"
              >
                <span>Explore {guide.relatedService.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-electricLime" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex min-h-[44px] items-center rounded-full border border-borderNeutral bg-warmCanvas px-4 py-2 text-xs font-semibold text-ink hover:border-ink"
              >
                View Concept Showcase
              </Link>
            </div>
          </div>

          {/* FAQ SECTION */}
          <section id="faqs" className="border-t border-borderNeutral pt-10">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-[1.75rem]">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-3">
              {guide.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen ? 'border-ink/40 bg-pureWhite' : 'border-borderNeutral bg-pureWhite/70'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left"
                    >
                      <span className="font-display text-sm font-bold text-ink sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink/60 transition-transform ${
                          isOpen ? 'rotate-180 text-ink' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="px-5 pb-4 text-sm leading-relaxed text-ink/80">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* CLOSING WHATSAPP CTA */}
          <section className="rounded-[24px] bg-ink p-6 text-pureWhite sm:p-8">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Want a clear written quote for your business?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-pureWhite/75">
              Tell us your goal in 30 seconds. We reply within 24 hours with a custom fixed written
              quote and realistic timeline — serving Gujranwala, Lahore, Sialkot, Gujrat,
              Sheikhupura, and clients worldwide.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-electricLime px-6 py-2.5 text-sm font-bold text-ink hover:bg-pureWhite"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-semibold text-pureWhite hover:border-electricLime hover:text-electricLime"
              >
                Request Written Quote
              </Link>
            </div>
          </section>

          {/* RELATED GUIDES */}
          <section className="border-t border-borderNeutral pt-10">
            <h2 className="font-display text-xl font-bold text-ink">More Plain-English Guides</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/guides/${r.slug}`}
                  className="group rounded-2xl border border-borderNeutral bg-pureWhite p-4 transition-colors hover:border-ink"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/55">
                    {r.category}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-bold leading-snug text-ink group-hover:underline">
                    {r.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
