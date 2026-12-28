import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export const DEFAULT_SEO_TITLE =
  'Custom Websites, Shopify, WordPress & SEO Agency in Gujranwala, Pakistan | JUNXION';
export const DEFAULT_SEO_DESCRIPTION =
  'JUNXION builds fast custom websites, Shopify stores, WordPress sites, local Google SEO, and AI UGC ads in Gujranwala, Pakistan. Fixed written quotes in 24 hours.';

export const GBP_MAPS_URL = 'https://share.google/G0a0BRSKVQGfINQxG';

function buildCanonicalUrl(pathname: string): string {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const trimmedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return `${baseUrl}${trimmedPath}`;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export type JsonLdObject = Record<string, unknown>;

export function SeoHead({
  title = DEFAULT_SEO_TITLE,
  description = DEFAULT_SEO_DESCRIPTION,
  canonicalPath,
  noIndex = false,
  jsonLd,
}: {
  title?: string;
  description?: string;
  canonicalPath?: string;
  noIndex?: boolean;
  jsonLd?: JsonLdObject | JsonLdObject[];
}) {
  const { pathname } = useLocation();
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = buildCanonicalUrl(canonicalPath ?? pathname);
  const ogImageUrl = `${baseUrl}/images/og-image.png`;
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', 'JUNXION Digital Studio');
    upsertMetaTag('property', 'og:locale', 'en_PK');
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:image:width', '1200');
    upsertMetaTag('property', 'og:image:height', '630');
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingRobots = document.querySelector('meta[name="robots"]');

    if (noIndex) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
      upsertMetaTag('name', 'robots', 'noindex');
    } else {
      if (existingRobots) {
        existingRobots.remove();
      }
      let canonicalLink = existingCanonical;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const oldScripts = document.querySelectorAll('script[data-route-jsonld="true"]');
    oldScripts.forEach((s) => s.remove());

    if (jsonLdString) {
      const parsed = JSON.parse(jsonLdString) as JsonLdObject | JsonLdObject[];
      const blocks = Array.isArray(parsed) ? parsed : [parsed];
      blocks.forEach((block) => {
        const scriptEl = document.createElement('script');
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.setAttribute('data-route-jsonld', 'true');
        scriptEl.textContent = JSON.stringify(block);
        document.head.appendChild(scriptEl);
      });
    }

    return () => {
      document.querySelectorAll('script[data-route-jsonld="true"]').forEach((s) => s.remove());
    };
  }, [title, description, canonicalUrl, ogImageUrl, noIndex, jsonLdString]);

  return null;
}

export const SEO = SeoHead;

export function buildServiceJsonLd({
  name,
  description,
  path,
  faqs,
}: {
  name: string;
  description: string;
  path: string;
  faqs: Array<{ q: string; a: string }>;
}): JsonLdObject[] {
  const url = `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}${path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      description,
      url,
      provider: {
        '@type': 'LocalBusiness',
        name: 'JUNXION Digital Studio',
        url: SITE_CONFIG.siteUrl,
        telephone: SITE_CONFIG.whatsappDisplay,
        email: SITE_CONFIG.email,
      },
      areaServed: [
        { '@type': 'City', name: 'Gujranwala' },
        { '@type': 'Country', name: 'Pakistan' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ];
}
